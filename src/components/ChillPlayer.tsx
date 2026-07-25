import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { CHILL_VIDEO, getChillEmbedOrigin } from "../data/chillVideos";
import { useReducedMotion } from "../hooks/useReducedMotion";

const EQ_BARS = 18;
const LG_QUERY = "(min-width: 1024px)";

type PlayerState = "idle" | "playing" | "paused" | "stopped";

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
  "inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-cyan-400/25 bg-cyan-400/5 px-3 text-xs text-cyan-300 transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

const primaryBtnClass =
  "inline-flex min-h-[44px] min-w-[72px] cursor-pointer items-center justify-center rounded border border-purple-500/40 bg-purple-500/15 px-4 text-xs tracking-widest text-purple-200 uppercase shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

export default function ChillPlayer() {
  const reducedMotion = useReducedMotion();
  const hostId = useId().replace(/:/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>("idle");
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.45);
  const [ready, setReady] = useState(false);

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
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;
              event.target.mute();
              event.target.setVolume(Math.round(volume * 100));
              setMuted(true);
              setReady(true);

              // Autoplay only on desktop lg+ once main interface mounts this player.
              if (isDesktopLg()) {
                event.target.mute();
                event.target.playVideo();
                setPlayerState("playing");
              }
            },
            onStateChange: (event) => {
              if (cancelled || !YT.PlayerState) return;
              const { data } = event;
              if (data === YT.PlayerState.PLAYING) {
                setPlayerState("playing");
              } else if (data === YT.PlayerState.PAUSED) {
                setPlayerState("paused");
              } else if (data === YT.PlayerState.ENDED) {
                setPlayerState("stopped");
              }
            },
          },
        });
        playerRef.current = player;
      } catch {
        // Keep HUD usable even if the embed script is blocked.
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
    // Mount once when main interface shows ChillPlayer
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
    player.playVideo();
    setPlayerState("playing");
  }, []);

  const handlePause = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    player.pauseVideo();
    setPlayerState("paused");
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

  const statusLabel =
    playerState === "playing" ? "● live" : playerState === "paused" ? "◐ paused" : "○ idle";

  return (
    <motion.section
      id="chill-player"
      aria-labelledby="chill-heading"
      className="relative z-10 hidden w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6 lg:block"
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={reducedMotion ? undefined : { delay: 0.65, duration: 0.7, ease: "easeOut" }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2
          id="chill-heading"
          className="text-xs tracking-[0.3em] text-cyan-400/80 uppercase"
        >
          Cyberpunk Hacker Radio
        </h2>
        <span className="text-[10px] text-slate-500">YouTube uplink · lg+</span>
      </div>

      <div className="terminal-panel relative flex h-full min-h-[min(420px,50vh)] flex-col overflow-hidden rounded-lg border border-cyan-400/25 bg-slate-950/90 shadow-[0_0_40px_rgba(34,211,238,0.1),inset_0_0_60px_rgba(0,0,0,0.5)] backdrop-blur-sm">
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

        <div className="flex items-center gap-2 border-b border-cyan-400/15 bg-slate-900/80 px-4 py-2.5">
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

        <div className="chill-yt-cover relative mx-3 mt-3 overflow-hidden rounded border border-cyan-400/15 bg-black sm:mx-4">
          <div className="chill-yt-host" title={CHILL_VIDEO.title}>
            <div id={`yt-host-${hostId}`} ref={hostRef} />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-purple-500/10"
          />
        </div>

        <div className="flex flex-col gap-4 px-4 py-4">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-purple-400/70 uppercase">
              Now playing
            </p>
            <p className="mt-1 text-sm text-cyan-300 sm:text-base">{CHILL_VIDEO.title}</p>
            <p className="mt-0.5 text-xs text-slate-500">{CHILL_VIDEO.subtitle}</p>
          </div>

          <div
            aria-hidden
            className="chill-eq flex h-14 items-end justify-between gap-1 sm:h-16 sm:gap-1.5"
          >
            {Array.from({ length: EQ_BARS }, (_, i) => (
              <span
                key={i}
                className={`chill-eq-bar flex-1 rounded-sm ${
                  playing && !reducedMotion ? "chill-eq-bar--active" : ""
                }`}
                style={
                  {
                    "--eq-delay": `${(i % 7) * 0.05}s`,
                    "--eq-scale": playing
                      ? 0.18 + ((i * 23 + 5) % 12) / 16
                      : 0.15,
                    height: reducedMotion || !playing ? "22%" : undefined,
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
            <button type="button" onClick={handlePlay} aria-label="Play hacker radio" className={primaryBtnClass}>
              Play
            </button>
            <button
              type="button"
              onClick={handlePause}
              aria-label="Pause hacker radio"
              aria-pressed={playerState === "paused"}
              className={btnClass}
            >
              Pause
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
              className={`${btnClass} ml-auto`}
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
                  const player = playerRef.current;
                  if (!player) return;
                  player.setVolume(Math.round(next * 100));
                  if (next <= 0.001) {
                    player.mute();
                    setMuted(true);
                  } else if (muted) {
                    player.unMute();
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

      <p className="mt-6 text-center text-[10px] tracking-[0.25em] text-slate-500 uppercase">
        Encrypted YouTube broadcast · lg+ only
      </p>
    </motion.section>
  );
}
