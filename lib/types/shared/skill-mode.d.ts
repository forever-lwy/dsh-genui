/** Bundled skill variants selectable from configuration. */
export declare const SKILL_MODES: readonly ["full", "compact"];
export type SkillMode = (typeof SKILL_MODES)[number];
/** Load the full bundled reference by default; existing installations keep the same behavior. */
export declare const DEFAULT_SKILL_MODE: SkillMode;
