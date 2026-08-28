"use client";

import { useMemo, useRef, useState } from "react";

const SEGMENT_COLORS = ["#f4c542", "#fdf6e3"];

const WHEEL_SIZE = 340;
const CENTER = WHEEL_SIZE / 2;
const OUTER_RADIUS = WHEEL_SIZE / 2 - 2;
const RING_WIDTH = 22;
const RADIUS = OUTER_RADIUS - RING_WIDTH;
const DOT_COUNT = 28;
const EXTRA_SPINS = 6;
const SPIN_DURATION_MS = 4000;

function polarToCartesian(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.sin(rad),
    y: CENTER - radius * Math.cos(rad),
  };
}

function segmentPath(startAngle: number, endAngle: number) {
  const start = polarToCartesian(startAngle, RADIUS);
  const end = polarToCartesian(endAngle, RADIUS);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${CENTER} ${CENTER} L ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

export default function LotteryPage() {
  const [namesText, setNamesText] = useState("週年大獎\n感謝禮\n購物金100元\n幸運兒\n哈囉禮物\n隱藏獎品");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const winnerIndexRef = useRef<number | null>(null);

  const names = useMemo(
    () =>
      namesText
        .split("\n")
        .map((n) => n.trim())
        .filter(Boolean),
    [namesText]
  );

  const segmentAngle = names.length > 0 ? 360 / names.length : 0;

  const handleSpin = () => {
    if (spinning || names.length < 2) return;

    const idx = Math.floor(Math.random() * names.length);
    const segCenter = idx * segmentAngle + segmentAngle / 2;
    const targetMod = (360 - segCenter + 360) % 360;

    winnerIndexRef.current = idx;
    setWinner(null);
    setSpinning(true);
    setRotation((prev) => {
      const delta =
        ((targetMod - (prev % 360) + 360) % 360) + 360 * EXTRA_SPINS;
      return prev + delta;
    });
  };

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName !== "transform") return;
    setSpinning(false);
    if (winnerIndexRef.current !== null) {
      setWinner(names[winnerIndexRef.current] ?? null);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-1 flex-col items-center overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 font-sans dark:from-sky-950 dark:via-slate-900 dark:to-slate-900">
      {/* decorative background */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden text-4xl opacity-70">
        <span className="absolute left-[4%] top-[6%]">🎈</span>
        <span className="absolute right-[6%] top-[10%] text-3xl">🎈</span>
        <span className="absolute left-[10%] top-[30%] text-2xl">🎊</span>
        <span className="absolute right-[10%] top-[45%] text-2xl">🎊</span>
        <span className="absolute bottom-[8%] left-[6%] text-5xl">🎁</span>
        <span className="absolute bottom-[6%] right-[8%] text-5xl">🎁</span>
        <span className="absolute bottom-[30%] left-[45%] text-xl">✨</span>
      </div>

      <main className="relative z-10 flex w-full max-w-4xl flex-1 flex-col items-center gap-8 px-6 py-12">
        {/* ribbon title */}
        <div className="relative">
          <div
            className="absolute -left-6 top-1/2 h-10 w-8 -translate-y-1/2 bg-pink-500"
            style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
          />
          <div
            className="absolute -right-6 top-1/2 h-10 w-8 -translate-y-1/2 bg-pink-500"
            style={{ clipPath: "polygon(100% 50%, 0 0, 0 100%)" }}
          />
          <div className="relative rounded-lg bg-pink-400 px-10 py-4 text-center shadow-md">
            <h1
              className="text-4xl font-black tracking-wide text-yellow-300"
              style={{ WebkitTextStroke: "1.5px #831843" }}
            >
              抽獎轉轉樂
            </h1>
            <p className="mt-1 text-sm font-semibold text-white">
              幸運轉盤，專屬驚喜等你拿
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-10 md:flex-row md:items-start md:justify-center">
          <div className="flex w-full max-w-sm flex-col gap-3 rounded-xl bg-white/90 p-5 shadow-md backdrop-blur dark:bg-zinc-900/90">
            <label
              htmlFor="names"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              獎項名單（一行一個，至少 2 個）
            </label>
            <textarea
              id="names"
              value={namesText}
              disabled={spinning}
              onChange={(e) => setNamesText(e.target.value)}
              rows={10}
              className="w-full resize-none rounded-lg border border-zinc-300 bg-white p-3 font-mono text-sm text-black outline-none focus:border-pink-400 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              目前名單：{names.length} 個
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div
              className="relative"
              style={{ width: WHEEL_SIZE, height: WHEEL_SIZE + 24 }}
            >
              {/* pointer pin */}
              <svg
                width={36}
                height={46}
                viewBox="0 0 36 46"
                className="absolute left-1/2 top-0 z-20 -translate-x-1/2 drop-shadow-md"
              >
                <path
                  d="M18 46 L4 20 A14 14 0 1 1 32 20 Z"
                  fill="#ec4899"
                  stroke="#be185d"
                  strokeWidth={2}
                />
                <circle
                  cx={18}
                  cy={18}
                  r={6}
                  fill="white"
                  stroke="#be185d"
                  strokeWidth={2}
                />
              </svg>

              <div
                className="absolute left-1/2 top-6 -translate-x-1/2"
                style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
              >
                <div
                  onTransitionEnd={handleTransitionEnd}
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning
                      ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.17, 0.67, 0.16, 0.99)`
                      : "none",
                  }}
                >
                  <svg
                    width={WHEEL_SIZE}
                    height={WHEEL_SIZE}
                    viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
                    className="drop-shadow-xl"
                  >
                    {/* outer pink ring */}
                    <circle
                      cx={CENTER}
                      cy={CENTER}
                      r={OUTER_RADIUS}
                      fill="#ec4899"
                      stroke="#be185d"
                      strokeWidth={2}
                    />
                    {/* white dots on ring */}
                    {Array.from({ length: DOT_COUNT }).map((_, j) => {
                      const angle = (360 / DOT_COUNT) * j;
                      const pos = polarToCartesian(
                        angle,
                        OUTER_RADIUS - RING_WIDTH / 2
                      );
                      return (
                        <circle
                          key={j}
                          cx={pos.x}
                          cy={pos.y}
                          r={3}
                          fill="white"
                        />
                      );
                    })}
                    {/* segment base */}
                    <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="#fdf6e3" />
                    {names.map((name, i) => {
                      const start = i * segmentAngle;
                      const end = start + segmentAngle;
                      const mid = start + segmentAngle / 2;
                      const flip = mid > 90 && mid < 270;
                      const labelPos = polarToCartesian(mid, RADIUS * 0.62);
                      return (
                        <g key={i}>
                          <path
                            d={segmentPath(start, end)}
                            fill={SEGMENT_COLORS[i % SEGMENT_COLORS.length]}
                            stroke="#be185d"
                            strokeWidth={1}
                          />
                          <text
                            x={labelPos.x}
                            y={labelPos.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={15}
                            fontWeight={800}
                            fill="#3f1d0f"
                            transform={`rotate(${mid + (flip ? 180 : 0)} ${labelPos.x} ${labelPos.y})`}
                          >
                            {name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* fixed center spin button */}
              <button
                onClick={handleSpin}
                disabled={spinning || names.length < 2}
                className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-pink-500 text-lg font-black text-white shadow-lg transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                style={{ marginTop: 24 }}
              >
                {spinning ? "抽獎中" : "開始"}
              </button>
            </div>

            {names.length < 2 && (
              <p className="text-sm text-red-500">請至少輸入 2 個獎項</p>
            )}

            {winner && !spinning && (
              <p className="rounded-full bg-pink-500 px-6 py-2 text-xl font-bold text-white shadow">
                🎉 中獎：{winner}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
