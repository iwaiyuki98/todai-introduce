import type { Program } from "@/lib/types";

interface Props {
  program: Program;
  showLangWarning: boolean;
}

const REGION_COLOR: Record<string, { bg: string; text: string; dot: string }> = {
  北米: { bg: "var(--indigo-50)", text: "var(--indigo-700)", dot: "var(--indigo-400)" },
  欧州: { bg: "#fef3f2", text: "#b42318", dot: "#f97066" },
  アジア: { bg: "#ecfdf3", text: "#067647", dot: "#47cd89" },
  オセアニア: { bg: "#fef6ee", text: "#b93815", dot: "#f79009" },
};

export default function ProgramCard({ program, showLangWarning }: Props) {
  const regionStyle = REGION_COLOR[program.regions[0]] ?? {
    bg: "var(--slate-50)",
    text: "var(--slate-600)",
    dot: "var(--slate-400)",
  };

  return (
    <div className="glass-card group rounded-2xl p-6 transition-all duration-300">
      {/* Top row: name + quota */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3
            className="text-base font-bold leading-snug text-[var(--slate-900)] group-hover:text-[var(--indigo-700)] transition-colors duration-200"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {program.name}
          </h3>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {/* Region badge */}
          {program.regions.map((r) => {
            const style = REGION_COLOR[r] ?? regionStyle;
            return (
              <span
                key={r}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold"
                style={{ background: style.bg, color: style.text }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: style.dot }}
                />
                {r}
              </span>
            );
          })}
          {/* Quota */}
          <span className="rounded-lg bg-[var(--indigo-50)] px-2.5 py-1 text-xs font-bold text-[var(--indigo-600)]">
            定員{program.quota}名
          </span>
        </div>
      </div>

      {/* Warning badge */}
      {showLangWarning && (
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--gold-200)] bg-[var(--gold-50)] px-3 py-1.5 text-xs font-medium text-[var(--gold-500)]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          語学要件あり（未入力） — 出典で確認
        </div>
      )}

      {/* Info grid */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <InfoItem
          label="対象学部"
          value={program.faculties.join(", ")}
          icon={
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />
          }
        />
        <InfoItem
          label="対象学年"
          value={`${program.min_grade}〜${program.max_grade}年`}
          icon={
            <path d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
          }
        />
        <InfoItem
          label="語学要件"
          value={
            program.language_requirements.length === 0
              ? "なし"
              : program.language_requirements
                  .map((r) => `${r.test.replace("_", " ")} ${r.min_score}+`)
                  .join(" / ")
          }
          icon={
            <>
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </>
          }
        />
        {program.deadlines.length > 0 && (
          <InfoItem
            label="締切"
            value={program.deadlines
              .map((d) => `${d.cycle} ${d.date}`)
              .join(" / ")}
            icon={
              <>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </>
            }
          />
        )}
      </div>

      {/* Notes */}
      {program.notes && (
        <p className="mt-3 rounded-xl bg-[var(--slate-50)] px-4 py-2.5 text-xs leading-relaxed text-[var(--slate-500)]">
          {program.notes}
        </p>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--slate-100)] pt-4">
        <span className="text-xs text-[var(--slate-300)]">
          最終確認: {program.last_verified_date}
        </span>
        <a
          href={program.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--slate-50)] px-3 py-1.5 text-xs font-semibold text-[var(--indigo-600)] transition-all duration-200 hover:bg-[var(--indigo-50)] hover:text-[var(--indigo-700)]"
        >
          出典を確認
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </div>
  );
}

/* ── Small info row component ── */
function InfoItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--slate-100)]">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--slate-400)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icon}
        </svg>
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--slate-400)]">
          {label}
        </div>
        <div className="mt-0.5 text-sm font-medium text-[var(--slate-700)]">
          {value}
        </div>
      </div>
    </div>
  );
}
