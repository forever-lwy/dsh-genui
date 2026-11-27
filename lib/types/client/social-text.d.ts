/**
 * Pure text measurement for the social post previews (`x-post`,
 * `linkedin-post`). Kept free of React so the counting rules are unit-tested
 * on their own and shared by the renderer, the standalone HTML export (same
 * renderer) and the native projection. X counting and URL detection come from
 * the official `twitter-text` parser; LinkedIn's fold is an estimate.
 * @module @changfenhuang/dsh-genui/client/social-text
 */
/** X's limit for a standard (non-Premium) post, in weighted characters (twitter-text v3). */
export declare const X_POST_LIMIT: number;
/** Every URL counts as this many characters, whatever its real length (t.co wrapping). */
export declare const X_URL_WEIGHT: number;
/** LinkedIn's hard limit for a post body. */
export declare const LINKEDIN_POST_LIMIT = 3000;
/**
 * Text as X stores and counts it: NFC-normalised. `parseTweet` normalises
 * internally; the preview renders and links the same normalised string so the
 * highlighted URLs line up with the ones that were weighed.
 */
export declare function normalizeXText(text: string): string;
/** One auto-linked URL inside a post, as UTF-16 offsets into the NFC text. */
export interface XUrlMatch {
    start: number;
    end: number;
    url: string;
}
/**
 * The URLs X auto-links (and wraps in t.co), found by twitter-text's own
 * extractor on the NFC text: scheme-less domains count too, trailing sentence
 * punctuation is excluded and balanced parentheses (`Foo_(bar)`) stay inside.
 */
export declare function findXUrls(text: string): XUrlMatch[];
/**
 * Display text for a link, approximating how X shows t.co-wrapped links: the
 * scheme and `www.` are dropped and anything past 30 characters is cut with an
 * ellipsis. This is a plain length cut, not X's own display_url algorithm; the
 * full URL stays available as a tooltip.
 */
export declare function xDisplayUrl(url: string): string;
/** Counter state for one post, straight from twitter-text's `parseTweet`. */
export interface XCharStatus {
    /** Weighted length (URL = 23, emoji sequence = 2, CJK = 2, Latin = 1). */
    weightedLength: number;
    limit: number;
    remaining: number;
    /** `parseTweet().valid`: non-empty, within the limit and free of characters X rejects. */
    valid: boolean;
    /** Nothing typed yet (`valid` is false, but a draft in progress is not an error). */
    empty: boolean;
    /** `parseTweet().permillage`: how full the ring is, in thousandths of the limit (can exceed 1000). */
    permillage: number;
    /**
     * `ok`; `near` in the last 20 characters (X turns the ring amber); `over` past
     * the limit (red, negative); `invalid` within the limit but rejected by
     * `parseTweet` because of characters X does not allow (U+FFFE, U+FEFF,
     * bidi overrides…). An empty post stays `ok`: it is a draft, not an error.
     */
    level: 'ok' | 'near' | 'over' | 'invalid';
}
/**
 * X's counter for one post, computed by the official parser with the default
 * v3 config (emoji parsing on). A custom `limit` (Premium long posts) only
 * changes `maxWeightedTweetLength`; every weight stays X's.
 */
export declare function xCharStatus(text: string, limit?: number): XCharStatus;
/** X's weighted character count for one post (see {@link xCharStatus}). */
export declare function countXChars(text: string): number;
/**
 * An ESTIMATE of the feed fold: the feed clamps a post to about three
 * rendered lines and also to a character budget, whichever runs out first.
 * LinkedIn publishes neither number; these are the widely reproduced 2026
 * measurements (about 210 characters on desktop, 140 in the mobile app,
 * 3 lines on both, blank lines spend a whole line). Characters per line follow
 * from the budget. Every surface that shows the result labels it an estimate.
 */
export declare const LINKEDIN_FOLD: {
    readonly desktop: {
        readonly chars: 210;
        readonly lines: 3;
        readonly charsPerLine: 70;
    };
    readonly mobile: {
        readonly chars: 140;
        readonly lines: 3;
        readonly charsPerLine: 47;
    };
};
export type LinkedInDevice = keyof typeof LINKEDIN_FOLD;
export interface LinkedInFold {
    /** Text shown above "…see more" (the whole text when nothing is hidden). */
    visible: string;
    truncated: boolean;
    /** Characters (code points) visible before the fold. */
    visibleChars: number;
    totalChars: number;
    /** Which budget cut the post, or null when it fits. */
    cutBy: 'chars' | 'lines' | null;
}
/** Code point length, the unit LinkedIn's limits are quoted in. */
export declare function countLinkedInChars(text: string): number;
/**
 * Where LinkedIn puts "…see more" for this text on this device. Each logical
 * line (split on `\n`) spends `ceil(length / charsPerLine)` rendered lines,
 * and an empty line spends one. A visible tail of blank lines is dropped
 * (LinkedIn shows a two-line preview when the third line is blank).
 */
export declare function linkedInFold(text: string, device?: LinkedInDevice): LinkedInFold;
