import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-black/60">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-zinc-900 dark:text-white"
        >
          <span className="text-2xl">🧰</span>
          moli 的小工具箱
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <a href="#tools" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            工具
          </a>
          <a href="#about" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            關於
          </a>
        </nav>
      </div>
    </header>
  );
}
