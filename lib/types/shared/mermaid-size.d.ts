/**
 * Shared Mermaid card size configuration. Host-trusted settings only: the
 * renderer never reads sizing from a model-authored spec.
 */
export declare const MERMAID_HEIGHT_MODES: readonly ["auto", "fixed"];
export type MermaidHeightMode = (typeof MERMAID_HEIGHT_MODES)[number];
export declare const MERMAID_OVERFLOW_MODES: readonly ["scroll", "scale"];
export type MermaidOverflowMode = (typeof MERMAID_OVERFLOW_MODES)[number];
export declare const DEFAULT_MERMAID_HEIGHT_MODE: MermaidHeightMode;
export declare const DEFAULT_MERMAID_HEIGHT = 520;
export declare const MIN_MERMAID_HEIGHT = 200;
export declare const MAX_MERMAID_HEIGHT = 2000;
export declare const DEFAULT_MERMAID_OVERFLOW: MermaidOverflowMode;
export declare const DEFAULT_MERMAID_MAX_WIDTH = 720;
export declare const MIN_MERMAID_MAX_WIDTH = 240;
export declare const MAX_MERMAID_MAX_WIDTH = 1600;
/** Resolved display sizing for Mermaid cards. */
export interface MermaidSizeConfig {
    /** auto: the card wraps the whole diagram (no clipping/scrolling); fixed: viewport height. */
    readonly mode: MermaidHeightMode;
    /** auto: maximum displayed height (scaled down to fit); fixed: viewport height. */
    readonly height: number;
    /** fixed mode only: scroll inside the viewport or scale the whole diagram to fit. */
    readonly overflow: MermaidOverflowMode;
    /** Maximum displayed width; narrower diagrams keep their natural size. */
    readonly maxWidth: number;
}
export declare const DEFAULT_MERMAID_SIZE: MermaidSizeConfig;
/** Normalize raw settings/config values; invalid or missing values fall back to defaults. */
export declare function normalizeMermaidSize(raw: Record<string, unknown> | undefined): MermaidSizeConfig;
/** Validation for editable settings drafts (invalid values block saving). */
export declare function isValidMermaidSize(value: Pick<MermaidSizeConfig, 'height' | 'maxWidth'>): boolean;
