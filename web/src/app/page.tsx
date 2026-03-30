import FilterForm from "@/components/FilterForm";
import programs from "@/data/programs.json";
import type { Program } from "@/lib/types";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--slate-50)]">
      {/* ── Hero Header ── */}
      <header className="hero-gradient noise-overlay relative overflow-hidden">
        {/* Decorative geometric elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[var(--gold-400)] opacity-[0.04] blur-3xl" />
          <div className="absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-[var(--indigo-400)] opacity-[0.06] blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 pb-12 pt-16">
          {/* Nav bar */}
          <nav className="mb-12 flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--gold-400)] shadow-lg shadow-[var(--gold-500)]/20">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--indigo-950)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-wide text-white/80">
                UTokyo USTEP
              </span>
            </div>
            <a
              href="https://www.u-tokyo.ac.jp/adm/go-global/ja/program-list-USTEP.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              公式サイト &rarr;
            </a>
          </nav>

          {/* Title block */}
          <div className="max-w-2xl">
            <div className="animate-fade-in-up">
              <span className="mb-4 inline-block rounded-full border border-[var(--gold-400)]/20 bg-[var(--gold-400)]/10 px-3 py-1 text-xs font-medium tracking-wider text-[var(--gold-300)]">
                東京大学 交換留学
              </span>
            </div>
            <h1
              className="animate-fade-in-up delay-100 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              あなたに合う
              <br />
              <span className="bg-gradient-to-r from-[var(--gold-300)] to-[var(--gold-400)] bg-clip-text text-transparent">
                留学先
              </span>
              を見つけよう
            </h1>
            <p className="animate-fade-in-up delay-200 mt-5 max-w-lg text-base leading-relaxed text-[var(--slate-400)]">
              USTEP交換留学プログラムの公式情報を構造化。
              <br className="hidden sm:block" />
              学部・学年・地域・語学スコアで、あなたの条件にマッチするプログラムを瞬時に検索。
            </p>
          </div>

          {/* Stats row */}
          <div className="animate-fade-in-up delay-400 mt-10 flex gap-8">
            <div>
              <div
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {(programs as Program[]).length}
                <span className="text-[var(--gold-400)]">+</span>
              </div>
              <div className="mt-0.5 text-xs text-[var(--slate-500)]">
                登録プログラム
              </div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <div
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                4<span className="text-[var(--gold-400)]">地域</span>
              </div>
              <div className="mt-0.5 text-xs text-[var(--slate-500)]">
                北米・欧州・アジア・オセアニア
              </div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <div
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                9<span className="text-[var(--gold-400)]">学部</span>
              </div>
              <div className="mt-0.5 text-xs text-[var(--slate-500)]">
                対応学部数
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave/divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 48h1440V24C1320 8 1200 0 1080 0S840 8 720 24 480 48 360 48 120 40 0 24v24z"
              fill="var(--slate-50)"
            />
          </svg>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="mx-auto -mt-2 max-w-4xl px-6 pb-16">
        <FilterForm programs={programs as Program[]} />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--slate-200)] bg-white/60 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--indigo-100)]">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--indigo-600)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <span
                className="text-sm font-semibold text-[var(--slate-700)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                東大交換留学ナビ
              </span>
            </div>
            <p className="text-center text-xs leading-relaxed text-[var(--slate-400)]">
              本サイトの情報は東京大学の公開情報に基づいています。最新情報は必ず
              <a
                href="https://www.u-tokyo.ac.jp/adm/go-global/ja/program-list-USTEP.html"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-0.5 font-medium text-[var(--indigo-500)] transition-colors hover:text-[var(--indigo-700)] hover:underline"
              >
                公式サイト
              </a>
              でご確認ください。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
