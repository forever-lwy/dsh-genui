/**
 * Shared limits and vocabulary for the fence prompt configuration. Imported by
 * the Host plugin and the browser settings page so the character counter, the
 * schema validation and the prompt assembler agree on one source of truth.
 */
/** Selectable fence guidance tiers. `false` disables fence guidance. */
export declare const FENCE_SECTIONS: readonly ["full", "minimal", "strict", false];
export type FenceSection = (typeof FENCE_SECTIONS)[number];
/** Default tier: the pre-existing proactive `full` guidance. */
export declare const DEFAULT_FENCE_SECTION: FenceSection;
/** How a custom prompt combines with the built-in fence section. */
export declare const PROMPT_MODES: readonly ["append", "override"];
export type PromptMode = (typeof PROMPT_MODES)[number];
/** Default mode: custom text is appended after the built-in section. */
export declare const DEFAULT_PROMPT_MODE: PromptMode;
/** Hard upper bound for the user-provided prompt text. */
export declare const MAX_CUSTOM_PROMPT_CHARS = 1200;
/** Character budget for the GenUI fence + reference sections together. */
export declare const SYSTEM_PROMPT_BUDGET = 3400;
