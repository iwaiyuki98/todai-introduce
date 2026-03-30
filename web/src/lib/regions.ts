/** MAIN_REGIONS: single source of truth for region filter options */
export const MAIN_REGIONS = ["北米", "欧州", "アジア", "オセアニア"] as const;

export type MainRegion = (typeof MAIN_REGIONS)[number];
