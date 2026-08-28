"use client";

import { useState } from "react";

type Fortune = {
  level: string;
  weight: number;
  color: string;
  summary: string;
  career: string;
  wealth: string;
  love: string;
};

const FORTUNES: Fortune[] = [
  {
    level: "大吉",
    weight: 10,
    color: "#d97706",
    summary: "諸事亨通，好運當頭！",
    career: "事業：機會湧現，大膽出擊",
    wealth: "財運：偏財旺，適合投資",
    love: "愛情：桃花朵朵開",
  },
  {
    level: "中吉",
    weight: 15,
    color: "#059669",
    summary: "運勢穩健向上，努力就有收穫",
    career: "事業：穩紮穩打，逐步升遷",
    wealth: "財運：正財穩定，收入增加",
    love: "愛情：感情升溫，多些主動",
  },
  {
    level: "小吉",
    weight: 15,
    color: "#0d9488",
    summary: "小有斬獲，保持平常心",
    career: "事業：進度順利，勿驕勿躁",
    wealth: "財運：小額進帳，量入為出",
    love: "愛情：關係平穩，用心經營",
  },
  {
    level: "吉",
    weight: 20,
    color: "#0284c7",
    summary: "運勢平順，一切按部就班",
    career: "事業：按計畫進行即可",
    wealth: "財運：普通，避免衝動消費",
    love: "愛情：平淡是真，多些陪伴",
  },
  {
    level: "末吉",
    weight: 15,
    color: "#64748b",
    summary: "先蹲後跳，耐心等待轉機",
    career: "事業：暫緩衝刺，蓄積實力",
    wealth: "財運：守成為上，勿貿然投資",
    love: "愛情：緣分未到，順其自然",
  },
  {
    level: "凶",
    weight: 15,
    color: "#ea580c",
    summary: "諸事不順，凡事多留意",
    career: "事業：易生阻礙，謹慎決策",
    wealth: "財運：破財小心，避免借貸",
    love: "愛情：溝通不良，退一步海闊天空",
  },
  {
    level: "大凶",
    weight: 10,
    color: "#b91c1c",
    summary: "低潮期，宜靜不宜動",
    career: "事業：暫緩重大決定，以守為攻",
    wealth: "財運：切勿投機，謹守荷包",
    love: "愛情：多包容體諒，避免爭執",
  },
];

function drawFortune(): Fortune {
  const total = FORTUNES.reduce((sum, f) => sum + f.weight, 0);
  let r = Math.random() * total;
  for (const f of FORTUNES) {
    if (r < f.weight) return f;
    r -= f.weight;
  }
  return FORTUNES[FORTUNES.length - 1];
}

const today = () =>
  new Date().toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });

export default function FortunePage() {
  const [drawing, setDrawing] = useState(false);
  const [result, setResult] = useState<Fortune | null>(null);
  const [drawId, setDrawId] = useState(0);

  const handleDraw = () => {
    if (drawing) return;
    setDrawing(true);
    setResult(null);
    setTimeout(() => {
      setResult(drawFortune());
      setDrawId((id) => id + 1);
      setDrawing(false);
    }, 900);
  };

  return (
    <div className="flex min-h-screen w-full flex-1 flex-col items-center bg-gradient-to-b from-red-900 via-red-800 to-red-900 font-sans">
      <main className="relative z-10 flex w-full max-w-2xl flex-1 flex-col items-center gap-8 px-6 py-16">
        <div className="pointer-events-none absolute inset-0 select-none overflow-hidden text-4xl opacity-40">
          <span className="absolute left-[6%] top-[4%]">🏮</span>
          <span className="absolute right-[6%] top-[6%]">🏮</span>
          <span className="absolute left-[10%] bottom-[10%] text-3xl">🌸</span>
          <span className="absolute right-[8%] bottom-[14%] text-3xl">🌸</span>
        </div>

        <h1 className="relative text-3xl font-bold tracking-wide text-yellow-300">
          🎋 好運抽籤
        </h1>
        <p className="relative -mt-4 text-sm font-medium text-yellow-100">
          {today()}・虔誠抽一支籤，看看今日運勢
        </p>

        <button
          onClick={handleDraw}
          disabled={drawing}
          className="relative flex h-40 w-40 flex-col items-center justify-center gap-2 rounded-full border-4 border-yellow-400 bg-red-700 text-yellow-100 shadow-lg transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:scale-100"
          style={drawing ? { animation: "shake 0.15s infinite" } : undefined}
        >
          <span className="text-5xl">🎋</span>
          <span className="text-base font-bold">
            {drawing ? "抽籤中…" : "點我抽籤"}
          </span>
        </button>

        {result && !drawing && (
          <div
            key={drawId}
            className="relative w-full max-w-md rounded-lg border-4 bg-[#fdf6e3] px-6 py-8 text-center shadow-2xl"
            style={{
              borderColor: result.color,
              animation: "pop-in 0.4s ease-out",
            }}
          >
            <span
              className="mb-3 inline-block rounded-full px-4 py-1 text-sm font-bold text-white"
              style={{ backgroundColor: result.color }}
            >
              今日運勢
            </span>
            <h2
              className="text-5xl font-black tracking-widest"
              style={{ color: result.color }}
            >
              {result.level}
            </h2>
            <p className="mt-3 text-lg font-semibold text-zinc-800">
              {result.summary}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-left text-sm text-zinc-700">
              <p>{result.career}</p>
              <p>{result.wealth}</p>
              <p>{result.love}</p>
            </div>
            <button
              onClick={handleDraw}
              className="mt-6 rounded-full bg-red-700 px-6 py-2 text-sm font-semibold text-yellow-100 transition-colors hover:bg-red-800"
            >
              重新抽籤
            </button>
          </div>
        )}

        <p className="relative text-xs text-yellow-100/70">僅供娛樂參考，好運靠自己努力</p>
      </main>
    </div>
  );
}
