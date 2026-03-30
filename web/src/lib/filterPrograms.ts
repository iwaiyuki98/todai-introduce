import { MAIN_REGIONS } from "./regions";
import type { Program, UserFilter } from "./types";

export function filterPrograms(
  user: UserFilter,
  programs: Program[]
): Program[] {
  return programs.filter((p) => {
    // Faculty match: "全学部" matches everyone
    const facultyMatch =
      p.faculties.includes("全学部") || p.faculties.includes(user.faculty);

    // Grade match: user's grade must be within range
    const gradeMatch = user.grade >= p.min_grade && user.grade <= p.max_grade;

    // Region match: "その他" uses negation logic
    const regionMatch =
      user.region === "その他"
        ? !MAIN_REGIONS.some((r) => p.regions.includes(r))
        : p.regions.includes(user.region);

    // Language match: skipped if user doesn't provide test info
    let langMatch: boolean;
    if (!user.lang_test || user.lang_score === undefined) {
      langMatch = true;
    } else if (p.language_requirements.length === 0) {
      langMatch = true;
    } else {
      langMatch = p.language_requirements.some((r) => {
        if (r.test !== user.lang_test) return false;
        if (user.lang_score! < r.min_score) return false;
        if (r.subscores && user.lang_subscores) {
          const { R, L, S, W } = r.subscores;
          if (R !== null && (user.lang_subscores.R ?? 0) < R) return false;
          if (L !== null && (user.lang_subscores.L ?? 0) < L) return false;
          if (S !== null && (user.lang_subscores.S ?? 0) < S) return false;
          if (W !== null && (user.lang_subscores.W ?? 0) < W) return false;
        }
        return true;
      });
    }

    return facultyMatch && gradeMatch && regionMatch && langMatch;
  });
}
