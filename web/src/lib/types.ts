export interface Subscores {
  R: number | null;
  L: number | null;
  S: number | null;
  W: number | null;
}

export interface LanguageRequirement {
  test: string;
  min_score: number;
  subscores?: Subscores;
}

export interface Deadline {
  cycle: string;
  date: string;
}

export interface Program {
  program_id: string;
  name: string;
  faculties: string[];
  min_grade: number;
  max_grade: number;
  language_requirements: LanguageRequirement[];
  quota: number;
  regions: string[];
  deadlines: Deadline[];
  source_url: string;
  last_verified_date: string;
  notes: string;
}

export interface UserFilter {
  faculty: string;
  grade: number;
  region: string;
  lang_test?: string;
  lang_score?: number;
  lang_subscores?: Partial<Subscores>;
}
