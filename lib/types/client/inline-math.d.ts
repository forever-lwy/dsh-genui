/** Pure fence-aware inline markup and TeX math detection (no React/CSS dependencies). */
export declare const INLINE: RegExp;
export declare const FENCE_MARKER: RegExp;
export declare function hasInlineMarkup(text: string): boolean;
/** Fence-aware check for TeX math tokens using the exact same rules as `renderInline`. */
export declare function hasInlineMath(text: string, depth?: number): boolean;
