import { describe, it, expect } from "vitest";
import { filterPrograms } from "../filterPrograms";
import type { Program, UserFilter } from "../types";

/** Helper: create a minimal program with overrides */
function makeProgram(overrides: Partial<Program> = {}): Program {
  return {
    program_id: "test-001",
    name: "テストプログラム",
    faculties: ["全学部"],
    min_grade: 1,
    max_grade: 4,
    language_requirements: [],
    quota: 10,
    regions: ["北米"],
    deadlines: [],
    source_url: "https://example.com",
    last_verified_date: "2026-03-30",
    notes: "",
    ...overrides,
  };
}

/** Helper: create a minimal user filter with overrides */
function makeUser(overrides: Partial<UserFilter> = {}): UserFilter {
  return {
    faculty: "工学部",
    grade: 2,
    region: "北米",
    ...overrides,
  };
}

describe("filterPrograms", () => {
  // 1. programs = [] → return []
  it("returns empty array when programs is empty", () => {
    expect(filterPrograms(makeUser(), [])).toEqual([]);
  });

  // 2. facultyMatch: p.faculties = ["全学部"] → マッチ
  it("matches when faculties includes 全学部", () => {
    const programs = [makeProgram({ faculties: ["全学部"] })];
    const result = filterPrograms(makeUser({ faculty: "法学部" }), programs);
    expect(result).toHaveLength(1);
  });

  // 3. facultyMatch: p.faculties = ["工学部"] + user.faculty = "工学部" → マッチ
  it("matches when user faculty is in program faculties", () => {
    const programs = [makeProgram({ faculties: ["工学部"] })];
    const result = filterPrograms(makeUser({ faculty: "工学部" }), programs);
    expect(result).toHaveLength(1);
  });

  // 4. facultyMatch: p.faculties = ["工学部"] + user.faculty = "法学部" → マッチしない
  it("does not match when user faculty is not in program faculties", () => {
    const programs = [makeProgram({ faculties: ["工学部"] })];
    const result = filterPrograms(makeUser({ faculty: "法学部" }), programs);
    expect(result).toHaveLength(0);
  });

  // 5. gradeMatch: user.grade = 2, min=1, max=4 → マッチ
  it("matches when grade is within range", () => {
    const programs = [makeProgram({ min_grade: 1, max_grade: 4 })];
    const result = filterPrograms(makeUser({ grade: 2 }), programs);
    expect(result).toHaveLength(1);
  });

  // 6. gradeMatch: user.grade = 1, min=2 → マッチしない
  it("does not match when grade is below min", () => {
    const programs = [makeProgram({ min_grade: 2, max_grade: 4 })];
    const result = filterPrograms(makeUser({ grade: 1 }), programs);
    expect(result).toHaveLength(0);
  });

  // 7. gradeMatch: user.grade = 5, max=4 → マッチしない
  it("does not match when grade exceeds max", () => {
    const programs = [makeProgram({ min_grade: 1, max_grade: 4 })];
    const result = filterPrograms(makeUser({ grade: 5 }), programs);
    expect(result).toHaveLength(0);
  });

  // 8. regionMatch: user.region = "北米", p.regions = ["北米"] → マッチ
  it("matches when user region is in program regions", () => {
    const programs = [makeProgram({ regions: ["北米"] })];
    const result = filterPrograms(makeUser({ region: "北米" }), programs);
    expect(result).toHaveLength(1);
  });

  // 9. regionMatch: user.region = "その他", p.regions = ["アフリカ"] → マッチ
  it("matches その他 when program region is not in MAIN_REGIONS", () => {
    const programs = [makeProgram({ regions: ["アフリカ"] })];
    const result = filterPrograms(makeUser({ region: "その他" }), programs);
    expect(result).toHaveLength(1);
  });

  // 10. regionMatch: user.region = "その他", p.regions = ["北米"] → マッチしない (BUG修正確認)
  it("does not match その他 when program region is in MAIN_REGIONS", () => {
    const programs = [makeProgram({ regions: ["北米"] })];
    const result = filterPrograms(makeUser({ region: "その他" }), programs);
    expect(result).toHaveLength(0);
  });

  // 11. langMatch: user.lang_test = undefined → マッチ (スキップ)
  it("matches when lang_test is not provided (skipped)", () => {
    const programs = [
      makeProgram({
        language_requirements: [{ test: "TOEFL_iBT", min_score: 80 }],
      }),
    ];
    const result = filterPrograms(makeUser(), programs);
    expect(result).toHaveLength(1);
  });

  // 12. langMatch: lang_test = "TOEFL_iBT", lang_score = 85, p.language_requirements = [] → マッチ (BUG修正確認)
  it("matches when program has no language requirements (empty array bug fix)", () => {
    const programs = [makeProgram({ language_requirements: [] })];
    const result = filterPrograms(
      makeUser({ lang_test: "TOEFL_iBT", lang_score: 85 }),
      programs
    );
    expect(result).toHaveLength(1);
  });

  // 13. langMatch: requirement min_score=80, user score=85 → マッチ
  it("matches when user lang score meets requirement", () => {
    const programs = [
      makeProgram({
        language_requirements: [{ test: "TOEFL_iBT", min_score: 80 }],
      }),
    ];
    const result = filterPrograms(
      makeUser({ lang_test: "TOEFL_iBT", lang_score: 85 }),
      programs
    );
    expect(result).toHaveLength(1);
  });

  // 14. langMatch: requirement min_score=80, user score=75 → マッチしない
  it("does not match when user lang score is below requirement", () => {
    const programs = [
      makeProgram({
        language_requirements: [{ test: "TOEFL_iBT", min_score: 80 }],
      }),
    ];
    const result = filterPrograms(
      makeUser({ lang_test: "TOEFL_iBT", lang_score: 75 }),
      programs
    );
    expect(result).toHaveLength(0);
  });
});
