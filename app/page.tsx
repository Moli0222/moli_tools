import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

type Tool = {
  href: string;
  emoji: string;
  name: string;
  description: string;
  accent: string;
};

const TOOLS: Tool[] = [
  {
    href: "/lottery",
    emoji: "🎡",
    name: "抽獎轉盤",
    description: "輸入參加名單，轉動幸運轉盤抽出得獎者，適合活動抽獎、隨機分組。",
    accent: "from-pink-500 to-rose-400",
  },
  {
    href: "/pomodoro",
    emoji: "🍅",
    name: "番茄鐘",
    description: "25 分鐘專注工作、搭配短長休息，用番茄工作法提升專注力。",
    accent: "from-red-500 to-orange-400",
  },
  {
    href: "/fortune",
    emoji: "🎋",
    name: "好運抽籤",
    description: "抽一支籤，看看今天運勢是大吉還是大凶，附事業、財運、愛情提點。",
    accent: "from-amber-500 to-yellow-400",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
        <section className="relative overflow-hidden px-6 py-24 text-center sm:py-32">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl dark:bg-pink-500/20" />
          <div className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl dark:bg-amber-500/20" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-red-300/30 blur-3xl dark:bg-red-500/10" />

          <h1 className="relative text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            🧰 moli 的小工具箱
          </h1>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            收藏幾個順手的小工具，抽獎、專注、求個好運氣，通通一頁搞定。
          </p>
          <a
            href="#tools"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-black"
          >
            探索工具
            <span aria-hidden>↓</span>
          </a>
        </section>

        <section id="tools" className="mx-auto w-full max-w-5xl px-6 pb-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.href} {...tool} />
            ))}
          </div>
        </section>

        <section
          id="about"
          className="mx-auto w-full max-w-3xl px-6 pb-24 text-center"
        >
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
            關於這個小工具箱
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            用 Next.js 打造的個人工具集，把生活跟工作上會用到的小功能集中在同一個地方，方便隨時取用。
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ToolCard({ href, emoji, name, description, accent }: Tool) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-zinc-900"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-3xl shadow-md`}
      >
        {emoji}
      </div>
      <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
        {name}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-zinc-900 transition-transform group-hover:translate-x-1 dark:text-white">
        前往使用
        <span aria-hidden>→</span>
      </span>
    </Link>
  );
}
