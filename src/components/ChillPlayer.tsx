import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { CHILL_VIDEO, getChillEmbedOrigin } from "../data/chillVideos";
import { useReducedMotion } from "../hooks/useReducedMotion";

const EQ_BARS = 24;
const LG_QUERY = "(min-width: 1024px)";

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

/** Match hacker radio panel height to the open terminal panel on lg+. */
function useTerminalPanelHeight(): number | null {
  const [height, setHeight] = useState<number | null>(null);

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
        setHeight(null);
        return;
      }

      const terminalPanel = document.querySelector<HTMLElement>("[data-terminal-panel]");
      if (!terminalPanel) {
        setHeight(null);
        return;
      }

      const apply = () => {
        const next = Math.round(terminalPanel.getBoundingClientRect().height);
        setHeight(next > 0 ? next : null);
      };

      apply();
      disconnect();
      observer = new ResizeObserver(apply);
      observer.observe(terminalPanel);
    };

    sync();
    media.addEventListener("change", sync);

    // Terminal mounts in the same row — re-query once after layout settles.
    const raf = window.requestAnimationFrame(sync);

    return () => {
      media.removeEventListener("change", sync);
      window.cancelAnimationFrame(raf);
      disconnect();
    };
  }, []);

  return height;
}

export default function ChillPlayer() {
  const reducedMotion = useReducedMotion();
  const hostId = useId().replace(/:/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>("idle");
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.45);
  const [ready, setReady] = useState(false);
  const matchedPanelHeight = useTerminalPanelHeight();

  const playing = playerState === "playing";

  useEffect(() => {
    let cancelled = false;
    let player: YtPlayer | null = null;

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
              event.target.mute();
              event.target.setVolume(Math.round(volume * 100));
              preferMaxQuality(event.target);
              setMuted(true);
              setReady(true);

              // Autoplay after boot when main interface mounts this player (lg+).
              if (isDesktopLg()) {
                event.target.mute();
                event.target.playVideo();
                preferMaxQuality(event.target);
                setPlayerState("playing");
              }
            },
            onStateChange: (event) => {
              if (cancelled || !YT.PlayerState) return;
              const { data } = event;
              if (data === YT.PlayerState.PLAYING) {
                preferMaxQuality(event.target);
                setPlayerState("playing");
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
      try {
        player?.destroy();
      } catch {
        // player may already be gone
      }
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- volume applied in separate effect
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || !ready) return;
    player.setVolume(Math.round(volume * 100));
    if (volume <= 0.001) {
      player.mute();
    }
  }, [volume, ready]);

  const handlePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    preferMaxQuality(player);
    player.playVideo();
    setPlayerState("playing");
  }, []);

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
      player.unMute();
      if (volume <= 0.001) {
        player.setVolume(45);
        setVolume(0.45);
      }
      setMuted(false);
    } else {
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
        className="terminal-panel relative flex min-h-[min(420px,50vh)] flex-col overflow-hidden rounded-lg border border-cyan-400/25 bg-slate-950/90 shadow-[0_0_40px_rgba(34,211,238,0.1),inset_0_0_60px_rgba(0,0,0,0.5)] backdrop-blur-sm lg:min-h-0 lg:flex-1"
        style={
          matchedPanelHeight != null
            ? { height: matchedPanelHeight, flex: "none" }
            : undefined
        }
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
            className="chill-eq flex h-16 items-end justify-between gap-0.5 sm:h-[4.5rem] sm:gap-1"
          >
            {Array.from({ length: EQ_BARS }, (_, i) => (
              <span
                key={i}
                className={`chill-eq-bar flex-1 rounded-sm ${
                  playing && !reducedMotion ? "chill-eq-bar--active" : ""
                }`}
                style={
                  {
                    "--eq-delay": `${(i * 0.037) % 0.55}s`,
                    "--eq-duration": `${0.28 + ((i * 13) % 9) * 0.04}s`,
                    "--eq-scale": playing
                      ? 0.12 + ((i * 29 + 11) % 14) / 18
                      : 0.12,
                    height: reducedMotion || !playing ? "18%" : undefined,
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
              aria-label="Play hacker radio"
              aria-pressed={playing}
              className={primaryBtnClass}
            >
              Play
            </button>
            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop hacker radio"
              aria-pressed={playerState === "stopped"}
              className={btnClass}
            >
              Stop
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute radio" : "Mute radio"}
              aria-pressed={muted}
              className={`${btnClass} ml-auto min-w-[44px] px-3`}
            >
              {muted ? "Unmute" : "Mute"}
            </button>

            <label className="flex min-h-[44px] items-center gap-2 text-[10px] tracking-widest text-slate-500 uppercase">
              Vol
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setVolume(next);
                  const yt = playerRef.current;
                  if (!yt) return;
                  yt.setVolume(Math.round(next * 100));
                  if (next <= 0.001) {
                    yt.mute();
                    setMuted(true);
                  } else if (muted) {
                    yt.unMute();
                    setMuted(false);
                  }
                }}
                aria-label="Radio volume"
                className="chill-volume h-1.5 w-24 cursor-pointer accent-cyan-400"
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
