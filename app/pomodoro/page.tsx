"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "work" | "short" | "long";

const DURATIONS: Record<Mode, number> = {
  work: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const MODE_LABEL: Record<Mode, string> = {
  work: "專注工作",
  short: "短休息",
  long: "長休息",
};

const MODE_COLOR: Record<Mode, string> = {
  work: "#ef4444",
  short: "#22c55e",
  long: "#3b82f6",
};

const LONG_BREAK_INTERVAL = 4;
const RADIUS = 110;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function playBeep() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
    osc.onended = () => ctx.close();
  } catch {
    // ignore if audio isn't available
  }
}

export default function PomodoroPage() {
  const [mode, setMode] = useState<Mode>("work");
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.work);
  const [isRunning, setIsRunning] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const originalTitle = useRef("番茄鐘");

  const switchTo = (nextMode: Mode) => {
    setMode(nextMode);
    setSecondsLeft(DURATIONS[nextMode]);
    setIsRunning(false);
  };

  const skip = () => {
    if (mode === "work") {
      const newCount = completedCount + 1;
      setCompletedCount(newCount);
      switchTo(newCount % LONG_BREAK_INTERVAL === 0 ? "long" : "short");
    } else {
      switchTo("work");
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft !== 0 || !isRunning) return;
    playBeep();
    if (mode === "work") {
      const newCount = completedCount + 1;
      setCompletedCount(newCount);
      const nextMode = newCount % LONG_BREAK_INTERVAL === 0 ? "long" : "short";
      setMode(nextMode);
      setSecondsLeft(DURATIONS[nextMode]);
    } else {
      setMode("work");
      setSecondsLeft(DURATIONS.work);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, isRunning]);

  useEffect(() => {
    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const ss = String(secondsLeft % 60).padStart(2, "0");
    document.title = isRunning
      ? `${mm}:${ss} · ${MODE_LABEL[mode]} - 番茄鐘`
      : originalTitle.current;
    return () => {
      document.title = originalTitle.current;
    };
  }, [secondsLeft, isRunning, mode]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const progress = secondsLeft / DURATIONS[mode];
  const dashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="flex min-h-screen w-full flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-1 flex-col items-center gap-8 px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          🍅 番茄鐘
        </h1>

        <div className="flex gap-2 rounded-full bg-zinc-200 p-1 dark:bg-zinc-800">
          {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchTo(m)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                mode === m
                  ? "bg-white text-black shadow dark:bg-zinc-700 dark:text-white"
                  : "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              {MODE_LABEL[m]}
            </button>
          ))}
        </div>

        <div className="relative flex items-center justify-center">
          <svg width={260} height={260} viewBox="0 0 260 260">
            <circle
              cx={130}
              cy={130}
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              className="text-zinc-200 dark:text-zinc-800"
              strokeWidth={14}
            />
            <circle
              cx={130}
              cy={130}
              r={RADIUS}
              fill="none"
              stroke={MODE_COLOR[mode]}
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashoffset}
              transform="rotate(-90 130 130)"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-mono text-6xl font-bold tabular-nums text-black dark:text-white">
              {mm}:{ss}
            </span>
            <span className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {MODE_LABEL[mode]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsRunning((r) => !r)}
            className="flex h-14 w-32 items-center justify-center rounded-full bg-foreground text-base font-semibold text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            {isRunning ? "暫停" : "開始"}
          </button>
          <button
            onClick={() => switchTo(mode)}
            className="flex h-14 w-24 items-center justify-center rounded-full border border-zinc-300 text-base font-medium text-black transition-colors hover:bg-black/[.04] dark:border-zinc-700 dark:text-white dark:hover:bg-white/[.06]"
          >
            重置
          </button>
          <button
            onClick={skip}
            className="flex h-14 w-24 items-center justify-center rounded-full border border-zinc-300 text-base font-medium text-black transition-colors hover:bg-black/[.04] dark:border-zinc-700 dark:text-white dark:hover:bg-white/[.06]"
          >
            跳過
          </button>
        </div>

        <div className="flex items-center gap-2">
          {Array.from({ length: LONG_BREAK_INTERVAL }).map((_, i) => (
            <span
              key={i}
              className={`text-2xl ${
                i < (completedCount % LONG_BREAK_INTERVAL || (completedCount > 0 ? LONG_BREAK_INTERVAL : 0))
                  ? "opacity-100"
                  : "opacity-20"
              }`}
            >
              🍅
            </span>
          ))}
          <span className="ml-2 text-sm text-zinc-500 dark:text-zinc-400">
            已完成 {completedCount} 個番茄鐘
          </span>
        </div>
      </main>
    </div>
  );
}
