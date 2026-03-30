"use client";

import { useState } from "react";
import { filterPrograms } from "@/lib/filterPrograms";
import { MAIN_REGIONS } from "@/lib/regions";
import type { Program, UserFilter } from "@/lib/types";
import ProgramCard from "./ProgramCard";

const FACULTIES = [
  "前期教養（1・2年）",
  "法学部",
  "経済学部",
  "文学部",
  "教育学部",
  "理学部",
  "工学部",
  "農学部",
  "医学部",
] as const;

const FACULTY_VALUE_MAP: Record<string, string> = {
  "前期教養（1・2年）": "前期教養",
};

const REGIONS = [...MAIN_REGIONS, "その他"] as const;

const REGION_ICONS: Record<string, string> = {
  北米: "🇺🇸",
  欧州: "🇪🇺",
  アジア: "🌏",
  オセアニア: "🇦🇺",
  その他: "🌍",
};

const LANG_TESTS = [
  { label: "TOEFL iBT", value: "TOEFL_iBT" },
  { label: "IELTS", value: "IELTS" },
  { label: "TOEIC", value: "TOEIC" },
  { label: "Cambridge", value: "Cambridge" },
  { label: "その他", value: "その他" },
] as const;

interface Props {
  programs: Program[];
}

export default function FilterForm({ programs }: Props) {
  const [faculty, setFaculty] = useState("");
  const [grade, setGrade] = useState("");
  const [region, setRegion] = useState("");
  const [langTest, setLangTest] = useState("");
  const [langScore, setLangScore] = useState("");
  const [results, setResults] = useState<Program[] | null>(null);


  const canSearch = faculty !== "" && grade !== "" && region !== "";

  function handleSearch() {
    if (!canSearch) return;

    const user: UserFilter = {
      faculty: FACULTY_VALUE_MAP[faculty] ?? faculty,
      grade: Number(grade),
      region,
      ...(langTest && langScore
        ? { lang_test: langTest, lang_score: Number(langScore) }
        : {}),
    };

    setResults(filterPrograms(user, programs));
  }

  const langNotProvided = !langTest || !langScore;

  const filledCount = [faculty, grade, region].filter(Boolean).length;
  const progressPercent = (filledCount / 3) * 100;

  return (
    <div className="space-y-8">
      {/* Notice */}
      <div className="animate-fade-in-up delay-300 flex items-start gap-3 rounded-2xl border border-[var(--gold-200)] bg-gradient-to-r from-[var(--gold-50)] to-white px-5 py-4">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--gold-400)]/15">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--gold-500)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <p className="text-sm leading-relaxed text-[var(--slate-600)]">
          大学院生は現在非対応です。学部生向けのUSTEPプログラムのみ表示しています。
        </p>
      </div>

      {/* Filter form */}
      <div className="animate-fade-in-up delay-400 glass-card rounded-3xl p-8">
        {/* Section header with progress */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2
              className="text-lg font-bold text-[var(--slate-900)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              条件を入力
            </h2>
            <p className="mt-1 text-xs text-[var(--slate-400)]">
              必須項目を入力して検索してください
            </p>
          </div>
          {/* Progress indicator */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-1.5 w-6 rounded-full transition-all duration-500"
                  style={{
                    background:
                      i < filledCount
                        ? "var(--indigo-500)"
                        : "var(--slate-200)",
                  }}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-[var(--slate-400)]">
              {filledCount}/3
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8 h-0.5 w-full overflow-hidden rounded-full bg-[var(--slate-100)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--indigo-500)] to-[var(--indigo-400)] transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Faculty */}
          <div className="group">
            <label
              htmlFor="faculty"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--slate-700)]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--indigo-100)] text-xs text-[var(--indigo-600)]">
                1
              </span>
              学部
              <span className="text-[var(--gold-500)]">*</span>
            </label>
            <select
              id="faculty"
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="select-modern focus-ring w-full rounded-xl border border-[var(--slate-200)] bg-white px-4 py-3 text-sm text-[var(--slate-900)] transition-all duration-200 hover:border-[var(--slate-300)] focus:border-[var(--indigo-400)] focus:shadow-[0_0_0_3px_rgba(74,82,196,0.1)]"
            >
              <option value="">選択してください</option>
              {FACULTIES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          {/* Grade */}
          <div>
            <label
              htmlFor="grade"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--slate-700)]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--indigo-100)] text-xs text-[var(--indigo-600)]">
                2
              </span>
              学年
              <span className="text-[var(--gold-500)]">*</span>
            </label>
            <select
              id="grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="select-modern focus-ring w-full rounded-xl border border-[var(--slate-200)] bg-white px-4 py-3 text-sm text-[var(--slate-900)] transition-all duration-200 hover:border-[var(--slate-300)] focus:border-[var(--indigo-400)] focus:shadow-[0_0_0_3px_rgba(74,82,196,0.1)]"
            >
              <option value="">選択してください</option>
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={g}>
                  {g}年
                </option>
              ))}
            </select>
          </div>

          {/* Region — pill selector */}
          <div className="sm:col-span-2">
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--slate-700)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--indigo-100)] text-xs text-[var(--indigo-600)]">
                3
              </span>
              志望地域
              <span className="text-[var(--gold-500)]">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(region === r ? "" : r)}
                  className={`focus-ring flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    region === r
                      ? "border-[var(--indigo-300)] bg-[var(--indigo-50)] text-[var(--indigo-700)] shadow-sm"
                      : "border-[var(--slate-200)] bg-white text-[var(--slate-600)] hover:border-[var(--slate-300)] hover:bg-[var(--slate-50)]"
                  }`}
                >
                  <span className="text-base">{REGION_ICONS[r]}</span>
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Language section — collapsible feel */}
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--slate-200)] bg-[var(--slate-50)]/50 p-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--slate-400)]">
            任意 — 英語技能テスト
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="langTest"
                className="mb-1.5 block text-sm font-medium text-[var(--slate-600)]"
              >
                テスト種別
              </label>
              <select
                id="langTest"
                value={langTest}
                onChange={(e) => setLangTest(e.target.value)}
                className="select-modern focus-ring w-full rounded-xl border border-[var(--slate-200)] bg-white px-4 py-3 text-sm text-[var(--slate-900)] transition-all duration-200 hover:border-[var(--slate-300)] focus:border-[var(--indigo-400)] focus:shadow-[0_0_0_3px_rgba(74,82,196,0.1)]"
              >
                <option value="">未入力（スキップ）</option>
                {LANG_TESTS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {langTest && (
              <div className="animate-fade-in">
                <label
                  htmlFor="langScore"
                  className="mb-1.5 block text-sm font-medium text-[var(--slate-600)]"
                >
                  スコア
                </label>
                <input
                  id="langScore"
                  type="number"
                  value={langScore}
                  onChange={(e) => setLangScore(e.target.value)}
                  placeholder="例: 85"
                  className="focus-ring w-full rounded-xl border border-[var(--slate-200)] bg-white px-4 py-3 text-sm text-[var(--slate-900)] transition-all duration-200 hover:border-[var(--slate-300)] focus:border-[var(--indigo-400)] focus:shadow-[0_0_0_3px_rgba(74,82,196,0.1)]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          disabled={!canSearch}
          className="btn-gradient focus-ring mt-8 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-semibold tracking-wide text-white"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          プログラムを検索
        </button>
      </div>

      {/* Results */}
      {results !== null && (
        <div className="animate-fade-in-up">
          {/* Results header */}
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2
                className="text-xl font-bold text-[var(--slate-900)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                検索結果
              </h2>
              <p className="mt-1 text-sm text-[var(--slate-400)]">
                {results.length > 0
                  ? `${results.length}件のプログラムが見つかりました`
                  : "条件に合うプログラムが見つかりませんでした"}
              </p>
            </div>
            {results.length > 0 && (
              <div className="badge-shimmer rounded-full border border-[var(--gold-200)] px-3 py-1 text-xs font-bold text-[var(--gold-500)]">
                {results.length}件
              </div>
            )}
          </div>

          {results.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--slate-100)]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--slate-400)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
              <p className="font-medium text-[var(--slate-700)]">
                該当するプログラムがありません
              </p>
              <div className="mx-auto mt-4 max-w-xs space-y-2 text-sm text-[var(--slate-400)]">
                <p>以下をお試しください:</p>
                <div className="flex flex-col gap-1.5">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[var(--slate-50)] px-3 py-1.5">
                    <span className="h-1 w-1 rounded-full bg-[var(--indigo-400)]" />
                    地域を広げて再検索
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[var(--slate-50)] px-3 py-1.5">
                    <span className="h-1 w-1 rounded-full bg-[var(--indigo-400)]" />
                    語学スコアを未入力にして再検索
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((p, index) => (
                <div
                  key={p.program_id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <ProgramCard
                    program={p}
                    showLangWarning={
                      langNotProvided && p.language_requirements.length > 0
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
