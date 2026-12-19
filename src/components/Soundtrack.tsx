"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// A four-bar loop. Schedule notes against the audio clock to avoid timer jitter.
function score(ctx: AudioContext) {
  const chords = [
    [50, 57, 61, 66],
    [45, 52, 59, 64],
    [47, 54, 57, 62],
    [43, 50, 57, 59],
  ];
  const lead = [
    69, 0, 73, 76, 78, 0, 76, 0, 71, 0, 0, 69, 64, 0, 0, 0, 66, 69, 71, 0, 74,
    0, 73, 69, 67, 0, 66, 62, 64, 0, 0, 0,
  ];
  function note(
    midi: number,
    time: number,
    duration: number,
    level: number,
    type: OscillatorType,
  ) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(level, time + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(env).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + duration);
  }
  let next = ctx.currentTime + 0.05;
  let i = 0;
  function schedule() {
    if (next < ctx.currentTime) next = ctx.currentTime + 0.04;
    while (next < ctx.currentTime + 0.6) {
      const chord = chords[Math.floor(i / 8)];
      if (i % 8 === 0) note(chord[0] - 12, next, 3, 0.095, "sine");
      note(chord[[0, 1, 2, 3, 1, 2, 3, 2][i % 8]], next, 1.5, 0.034, "sine");
      if (lead[i]) note(lead[i], next, 1.4, 0.032, "triangle");
      i = (i + 1) % lead.length;
      next += 0.395;
    }
  }
  schedule();
  return window.setInterval(schedule, 220);
}

export default function Soundtrack() {
  const player = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || !player.current) return;
    const ctx = player.current;
    const timer = score(ctx);
    return () => {
      clearInterval(timer);
      void ctx.close();
    };
  }, [playing]);
  return (
    <button
      type="button"
      title={playing ? "Mute music" : "Play music"}
      aria-label="Music"
      aria-pressed={playing}
      onClick={() => {
        if (!playing) player.current = new AudioContext();
        setPlaying(!playing);
      }}
    >
      {playing ? <Volume2 /> : <VolumeX />}
    </button>
  );
}
