import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

type ChillTrack = {
  id: string;
  title: string;
  subtitle: string;
  /** Base oscillator frequency (Hz) */
  freq: number;
  /** Low-pass cutoff (Hz) */
  cutoff: number;
};

const TRACKS: ChillTrack[] = [
  {
    id: "neural-drift",
    title: "Neural Drift",
            subtitle: "encrypted pad · night ops",
            freq: 110,
            cutoff: 480,
          },
          {
            id: "cyan-pulse",
            title: "Cyan Pulse",
            subtitle: "soft drone · ghost channel",
            freq: 98,
            cutoff: 420,
          },
          {
            id: "purple-haze",
            title: "Purple Haze Loop",
            subtitle: "detuned hum · black ICE",
            freq: 130.81,
            cutoff: 520,
          },
        ];

const EQ_BARS = 12;

type AmbientEngine = {
  ctx: AudioContext;
  master: GainNode;
  stop: () => void;
};

function createAmbientEngine(track: ChillTrack, volume: number): AmbientEngine {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = volume;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = track.cutoff;
  filter.Q.value = 0.7;
  filter.connect(master);

  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = track.cutoff * 0.18;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  const oscillators: OscillatorNode[] = [];
  const ratios = [1, 1.5, 2];
  const gains = [0.22, 0.12, 0.08];

  ratios.forEach((ratio, index) => {
    const osc = ctx.createOscillator();
    osc.type = index === 0 ? "sine" : "triangle";
    osc.frequency.value = track.freq * ratio;

    const detune = ctx.createOscillator();
    detune.type = "sine";
    detune.frequency.value = track.freq * ratio * 1.003;

    const mix = ctx.createGain();
    mix.gain.value = gains[index] ?? 0.1;

    osc.connect(mix);
    detune.connect(mix);
    mix.connect(filter);

    osc.start();
    detune.start();
    oscillators.push(osc, detune);
  });

  return {
    ctx,
    master,
    stop: () => {
      oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // already stopped
        }
      });
      try {
        lfo.stop();
        lfo.disconnect();
      } catch {
        // already stopped
      }
      void ctx.close();
    },
  };
}

export default function ChillPlayer() {
  const reducedMotion = useReducedMotion();
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const engineRef = useRef<AmbientEngine | null>(null);

  const track = TRACKS[trackIndex] ?? TRACKS[0];

  useEffect(() => {
    return () => {
      engineRef.current?.stop();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.master.gain.value = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (!playing) {
      engineRef.current?.stop();
      engineRef.current = null;
      return;
    }

    engineRef.current?.stop();
    const engine = createAmbientEngine(track, volume);
    engineRef.current = engine;

    void engine.ctx.resume();

    return () => {
      engine.stop();
      if (engineRef.current === engine) {
        engineRef.current = null;
      }
    };
    // volume applied via separate effect while playing
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart only on track/play changes
  }, [playing, track]);

  const togglePlay = () => setPlaying((prev) => !prev);

  const prevTrack = () => {
    setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
  };

  const nextTrack = () => {
    setTrackIndex((i) => (i + 1) % TRACKS.length);
  };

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
        <span className="text-[10px] text-slate-500">Web Audio · pirate freq</span>
      </div>

      <div
        className="terminal-panel relative flex h-full min-h-[min(420px,50vh)] flex-col overflow-hidden rounded-lg border border-cyan-400/25 bg-slate-950/90 shadow-[0_0_40px_rgba(34,211,238,0.1),inset_0_0_60px_rgba(0,0,0,0.5)] backdrop-blur-sm"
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
            {playing ? "● live" : "○ idle"}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between px-4 py-5">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-purple-400/70 uppercase">
              Now playing
            </p>
            <p className="mt-2 text-sm text-cyan-300 sm:text-base">{track.title}</p>
            <p className="mt-1 text-xs text-slate-500">{track.subtitle}</p>
            <p className="mt-3 text-[10px] text-slate-600">
              Track {trackIndex + 1} / {TRACKS.length}
            </p>
          </div>

          <div
            aria-hidden
            className="chill-eq mt-6 flex h-16 items-end justify-between gap-1.5"
          >
            {Array.from({ length: EQ_BARS }, (_, i) => (
              <span
                key={i}
                className={`chill-eq-bar flex-1 rounded-sm bg-gradient-to-t from-purple-500/80 to-cyan-400/90 ${
                  playing && !reducedMotion ? "chill-eq-bar--active" : ""
                }`}
                style={
                  {
                    "--eq-delay": `${i * 0.07}s`,
                    "--eq-scale": playing ? 0.35 + ((i * 17) % 10) / 14 : 0.2,
                    height: reducedMotion || !playing ? "20%" : undefined,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div
            role="toolbar"
            aria-label="Cyberpunk Hacker Radio controls"
            className="mt-6 flex flex-wrap items-center gap-2 border-t border-cyan-400/10 pt-4"
          >
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-cyan-400/25 bg-cyan-400/5 px-3 text-xs text-cyan-300 transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300"
            >
              ‹‹
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause hacker radio" : "Play hacker radio"}
              aria-pressed={playing}
              className="inline-flex min-h-[44px] min-w-[88px] cursor-pointer items-center justify-center rounded border border-purple-500/40 bg-purple-500/15 px-4 text-xs tracking-widest text-purple-200 uppercase shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-cyan-400/25 bg-cyan-400/5 px-3 text-xs text-cyan-300 transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300"
            >
              ››
            </button>

            <label className="ml-auto flex min-h-[44px] items-center gap-2 text-[10px] tracking-widest text-slate-500 uppercase">
              Vol
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                aria-label="Radio volume"
                className="chill-volume h-1.5 w-24 cursor-pointer accent-cyan-400"
              />
            </label>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-[10px] tracking-[0.25em] text-slate-500 uppercase">
        Encrypted broadcast · lg+ only
      </p>
    </motion.section>
  );
}
