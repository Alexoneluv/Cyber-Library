import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { CHILL_VIDEO, getChillEmbedOrigin } from "../data/chillVideos";
import { useReducedMotion } from "../hooks/useReducedMotion";

const EQ_BARS = 24;
const LG_QUERY = "(min-width: 1024px)";
const DEFAULT_VOLUME = CHILL_VIDEO.defaultVolume;

type PlayerState = "idle" | "playing" | "stopped";

type YtPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
  setPlaybackQuality?: (quality: string) => void;
  setPlaybackQualityRange?: (suggestedQualityMin: string, suggestedQualityMax: string) => void;
  getAvailableQualityLevels?: () => string[];
};

type YtNamespace = {
  Player: new (
    element: HTMLElement | string,
    config: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YtPlayer }) => void;
        onStateChange?: (event: { data: number; target: YtPlayer }) => void;
      };
    },
  ) => YtPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
};

declare global {
  interface Window {
    YT?: YtNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function isDesktopLg(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(LG_QUERY).matches;
}

/** Prefer highest available quality (highres → hd1080 → hd720). */
function preferMaxQuality(player: YtPlayer): void {
  try {
    player.setPlaybackQualityRange?.("hd1080", "highres");
  } catch {
    // optional API
  }

  const levels = player.getAvailableQualityLevels?.() ?? [];
  const preferred = [...CHILL_VIDEO.preferredQualities, "large"] as string[];
  const best = preferred.find((level) => levels.includes(level)) ?? "hd1080";

  try {
    player.setPlaybackQuality?.(best);
  } catch {
    try {
      player.setPlaybackQuality?.("hd1080");
    } catch {
      // quality hint unsupported
    }
  }
}

function loadYouTubeApi(): Promise<YtNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  return new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube IFrame API failed to load"));
      }
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("YouTube IFrame API script error"));
      document.head.appendChild(script);
    } else if (window.YT?.Player) {
      resolve(window.YT);
    }
  });
}

const btnClass =
  "inline-flex min-h-[44px] min-w-[72px] cursor-pointer items-center justify-center rounded border border-cyan-400/25 bg-cyan-400/5 px-4 text-xs tracking-widest text-cyan-300 uppercase transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

const primaryBtnClass =
  "inline-flex min-h-[44px] min-w-[88px] cursor-pointer items-center justify-center rounded border border-purple-500/40 bg-purple-500/15 px-4 text-xs tracking-widest text-purple-200 uppercase shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

/** Optional: sync player min-height when terminal grows taller than CSS baseline. */
function useTerminalPanelMinHeight(): number | undefined {
  const [minHeight, setMinHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const media = window.matchMedia(LG_QUERY);
    let observer: ResizeObserver | null = null;

    const disconnect = () => {
      observer?.disconnect();
      observer = null;
    };

    const sync = () => {
      if (!media.matches) {
        disconnect();
        setMinHeight(undefined);
        return;
      }

      const terminalPanel = document.querySelector<HTMLElement>("[data-terminal-panel]");
      if (!terminalPanel) {
        setMinHeight(undefined);
        return;
      }

      const apply = () => {
        const next = Math.round(terminalPanel.getBoundingClientRect().height);
        setMinHeight(next > 0 ? next : undefined);
      };

      apply();
      disconnect();
      observer = new ResizeObserver(apply);
      observer.observe(terminalPanel);
    };

    sync();
    media.addEventListener("change", sync);
    const raf = window.requestAnimationFrame(sync);

    return () => {
      media.removeEventListener("change", sync);
      window.cancelAnimationFrame(raf);
      disconnect();
    };
  }, []);

  return minHeight;
}

const DEFAULT_VOLUME_NORM = DEFAULT_VOLUME / 100;

export default function ChillPlayer() {
  const reducedMotion = useReducedMotion();
  const hostId = useId().replace(/:/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  /** True when autoplay had to stay muted until the user presses Play. */
  const unmuteOnPlayRef = useRef(false);
  const lastVolumeRef = useRef(DEFAULT_VOLUME_NORM);
  const [playerState, setPlayerState] = useState<PlayerState>("idle");
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME_NORM);
  const [ready, setReady] = useState(false);
  const terminalMinHeight = useTerminalPanelMinHeight();

  const playing = playerState === "playing";

  useEffect(() => {
    let cancelled = false;
    let player: YtPlayer | null = null;
    let autoplayFallbackTimer = 0;

    const boot = async () => {
      try {
        const YT = await loadYouTubeApi();
        if (cancelled || !hostRef.current) return;

        player = new YT.Player(hostRef.current, {
          videoId: CHILL_VIDEO.id,
          host: getChillEmbedOrigin(),
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            // Hint HD; runtime preferMaxQuality reinforces after levels load
            vq: "hd1080",
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;
              event.target.setVolume(DEFAULT_VOLUME);
              preferMaxQuality(event.target);
              setVolume(DEFAULT_VOLUME_NORM);
              lastVolumeRef.current = DEFAULT_VOLUME_NORM;
              setReady(true);

              // Autoplay after boot when main interface mounts this player (lg+).
              // Prefer unmuted + default volume. Browsers often block unmuted autoplay —
              // fall back to muted autoplay, then unmute on the first user Play click.
              if (isDesktopLg()) {
                event.target.unMute();
                event.target.setVolume(DEFAULT_VOLUME);
                event.target.playVideo();
                preferMaxQuality(event.target);
                setMuted(false);
                setPlayerState("playing");

                autoplayFallbackTimer = window.setTimeout(() => {
                  if (cancelled) return;
                  const yt = playerRef.current;
                  if (!yt || !YT.PlayerState) return;

                  const state = yt.getPlayerState();
                  const isActive =
                    state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING;
                  const stillMuted = yt.isMuted();

                  if (!isActive || stillMuted) {
                    yt.mute();
                    yt.playVideo();
                    unmuteOnPlayRef.current = true;
                    setMuted(true);
                    setPlayerState("playing");
                  }
                }, 450);
              } else {
                event.target.unMute();
                setMuted(false);
              }
            },
            onStateChange: (event) => {
              if (cancelled || !YT.PlayerState) return;
              const { data } = event;
              if (data === YT.PlayerState.PLAYING) {
                preferMaxQuality(event.target);
                setPlayerState("playing");
                setMuted(event.target.isMuted());
              } else if (data === YT.PlayerState.ENDED) {
                setPlayerState("stopped");
              } else if (data === YT.PlayerState.PAUSED) {
                // No Pause control — treat external pause as stopped/idle visually
                setPlayerState((prev) => (prev === "playing" ? "stopped" : prev));
              }
            },
          },
        });
        playerRef.current = player;
      } catch {
        if (!cancelled) setReady(false);
      }
    };

    void boot();

    return () => {
      cancelled = true;
      window.clearTimeout(autoplayFallbackTimer);
      try {
        player?.destroy();
      } catch {
        // player may already be gone
      }
      playerRef.current = null;
    };
  }, []);

  const applyVolume = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(1, next));
      setVolume(clamped);

      const player = playerRef.current;
      if (!player) return;

      if (clamped <= 0.001) {
        player.mute();
        setMuted(true);
        return;
      }

      player.setVolume(Math.round(clamped * 100));
      lastVolumeRef.current = clamped;

      if (player.isMuted() || muted) {
        player.unMute();
        unmuteOnPlayRef.current = false;
        setMuted(false);
      }
    },
    [muted],
  );

  const handlePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    preferMaxQuality(player);

    const targetVolume =
      volume > 0.001 ? volume : lastVolumeRef.current > 0.001 ? lastVolumeRef.current : DEFAULT_VOLUME_NORM;
    player.setVolume(Math.round(targetVolume * 100));
    setVolume(targetVolume);
    lastVolumeRef.current = targetVolume;

    // User gesture: unmute if autoplay was forced muted by browser policy.
    if (unmuteOnPlayRef.current || player.isMuted() || muted) {
      player.unMute();
      unmuteOnPlayRef.current = false;
      setMuted(false);
    }

    player.playVideo();
    setPlayerState("playing");
  }, [muted, volume]);

  /** Stop = pause + seek to start (cue at 0), keep embed mounted. */
  const handleStop = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    player.pauseVideo();
    player.seekTo(0, true);
    setPlayerState("stopped");
  }, []);

  const toggleMute = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (player.isMuted() || muted) {
      const restore =
        lastVolumeRef.current > 0.001 ? lastVolumeRef.current : DEFAULT_VOLUME_NORM;
      player.setVolume(Math.round(restore * 100));
      player.unMute();
      unmuteOnPlayRef.current = false;
      setVolume(restore);
      lastVolumeRef.current = restore;
      setMuted(false);
    } else {
      if (volume > 0.001) {
        lastVolumeRef.current = volume;
      }
      player.mute();
      setMuted(true);
    }
  }, [muted, volume]);

  const statusLabel = playing ? "● live" : "○ idle";

  return (
    <motion.section
      id="chill-player"
      aria-labelledby="chill-heading"
      className="relative z-10 hidden w-full max-w-3xl flex-col px-4 pb-16 pt-8 sm:px-6 lg:flex lg:min-h-0 lg:flex-1 lg:self-stretch"
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={reducedMotion ? undefined : { delay: 0.65, duration: 0.7, ease: "easeOut" }}
    >
      <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
        <h2
          id="chill-heading"
          className="text-xs tracking-[0.3em] text-cyan-400/80 uppercase"
        >
          Cyberpunk Hacker Radio
        </h2>
        <span className="text-[10px] text-slate-500">YouTube HD · lg+</span>
      </div>

      <div
        className="terminal-panel relative flex min-h-[min(420px,50vh)] flex-col overflow-hidden rounded-lg border border-cyan-400/25 bg-slate-950/90 shadow-[0_0_40px_rgba(34,211,238,0.1),inset_0_0_60px_rgba(0,0,0,0.5)] backdrop-blur-sm lg:flex-1"
        style={terminalMinHeight != null ? { minHeight: terminalMinHeight } : undefined}
      >
        <span
          aria-hidden
          className="terminal-corner absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-purple-500/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-purple-500/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-purple-500/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-purple-500/50"
        />

        <div className="flex shrink-0 items-center gap-2 border-b border-cyan-400/15 bg-slate-900/80 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" aria-hidden />
          <span className="ml-2 text-[10px] tracking-widest text-slate-500 uppercase">
            hacker_radio — encrypted
          </span>
          <span
            className={`ml-auto text-[10px] tracking-widest uppercase ${
              playing ? "text-emerald-400" : "text-slate-600"
            }`}
          >
            {statusLabel}
          </span>
        </div>

        <div className="chill-yt-cover relative mx-3 mt-3 min-h-0 flex-1 overflow-hidden rounded border border-cyan-400/15 bg-black sm:mx-4">
          <div className="chill-yt-host" title={CHILL_VIDEO.title}>
            <div id={`yt-host-${hostId}`} ref={hostRef} />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-purple-500/10"
          />
        </div>

        <div className="flex shrink-0 flex-col gap-3 px-4 py-4">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-purple-400/70 uppercase">
              Now playing
            </p>
            <p className="mt-1 text-sm text-cyan-300 sm:text-base">{CHILL_VIDEO.title}</p>
            <p className="mt-0.5 text-xs text-slate-500">{CHILL_VIDEO.subtitle}</p>
          </div>

          <div
            aria-hidden
            className="chill-eq flex h-24 items-end justify-between gap-0.5 sm:h-32 sm:gap-1"
          >
            {Array.from({ length: EQ_BARS }, (_, i) => (
              <span
                key={i}
                className={`chill-eq-bar flex-1 rounded-sm ${
                  playing && !reducedMotion ? "chill-eq-bar--active" : ""
                }`}
                style={
                  {
                    "--eq-delay": `${(i * 0.041 + (i % 5) * 0.018) % 0.72}s`,
                    "--eq-duration": `${0.22 + ((i * 17) % 11) * 0.045}s`,
                    "--eq-scale": playing
                      ? 0.06 + ((i * 37 + 7) % 17) / 22
                      : 0.08,
                    height: reducedMotion || !playing ? "14%" : "100%",
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div
            role="toolbar"
            aria-label="Cyberpunk Hacker Radio controls"
            className="flex flex-wrap items-center gap-2 border-t border-cyan-400/10 pt-4"
          >
            <button
              type="button"
              onClick={handlePlay}
              disabled={!ready}
              aria-label="Play hacker radio"
              aria-pressed={playing}
              className={primaryBtnClass}
            >
              Play
            </button>
            <button
              type="button"
              onClick={handleStop}
              disabled={!ready}
              aria-label="Stop hacker radio"
              aria-pressed={playerState === "stopped"}
              className={btnClass}
            >
              Stop
            </button>

            <button
              type="button"
              onClick={toggleMute}
              disabled={!ready}
              aria-label={muted ? "Unmute radio" : "Mute radio"}
              aria-pressed={muted}
              className={`${btnClass} min-w-[88px]`}
            >
              {muted ? "Unmute" : "Mute"}
            </button>

            <label className="ml-auto flex min-h-[44px] min-w-[44px] flex-1 items-center justify-end gap-2 text-[10px] tracking-widest text-slate-500 uppercase sm:flex-none">
              Vol
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                disabled={!ready}
                onChange={(event) => applyVolume(Number(event.target.value))}
                aria-label="Radio volume"
                className="chill-volume h-1.5 w-full max-w-28 cursor-pointer accent-cyan-400 sm:w-24"
              />
            </label>
          </div>
        </div>
      </div>

      <p className="mt-6 shrink-0 text-center text-[10px] tracking-[0.25em] text-slate-500 uppercase">
        Encrypted YouTube broadcast · lg+ only
      </p>
    </motion.section>
  );
}
