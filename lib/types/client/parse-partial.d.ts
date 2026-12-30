/**
 * Partial GenUI spec parsing: extract the components that are already
 * complete from a still-growing ```dsh-ui fence body, so the UI can render
 * top-down as the model writes — each finished component appears the moment
 * its JSON object closes, instead of the whole block waiting for the fence.
 *
 * Strategy (tolerant, white-list-agnostic, BOUNDED):
 * 1. Full parse first (the common settled case) — at most one.
 * 2. ONE left-to-right scan collects the repair candidates: every position
 *    where the prefix is bracket-balanced (trailing comma / fence tail) and
 *    every value close inside the still-open root, with the closing brackets
 *    that would end the open scopes there. The latter is what makes a finished
 *    CHILD appear before its container closes. Partial candidates must parse as
 *    a spec root (an invalid close is simply skipped); bare components wait for
 *    their own root close.
 *    The ring buffer keeps only the longest-direction candidates (≤ MAX_PARTIAL_REPAIR_ATTEMPTS),
 *    so the work is O(n) with a hard parse-attempt cap — a pathological
 *    input can never re-scan prefixes or burn seconds in JSON.parse.
 * 3. Candidates are tried longest first; the first that parses as a GenUI
 *    spec wins. Nothing parses → null (streaming partial, wait for more).
 *
 * The result is only ever a PREFIX of the intended spec, so it is always
 * safe to render: components already present are complete and valid.
 *
 * `ponytail:` the 32-candidate / 33-parse budget is the protection ceiling;
 * only real streaming samples proving a recovery shortfall justify switching
 * to a tokenizing parser.
 */
import { type GenuiSpec } from './spec.ts';
/** Default repair-candidate budget (adjustable; see the design doc). */
export declare const MAX_PARTIAL_REPAIR_ATTEMPTS = 32;
/** Override the repair-candidate budget (tests / tuning). */
export declare function setMaxPartialRepairAttempts(n: number): void;
/** One repair candidate: a balanced prefix of the body ending at `end`,
 *  plus the closing brackets to append (empty when already balanced). */
export interface PartialCandidate {
    end: number;
    closingSuffix: string;
}
/** Result of a partial parse attempt including structural metadata for
 *  streaming repair gating and settled truncation detection. */
export interface PartialParseMeta {
    spec: GenuiSpec | null;
    /** True when the root value appears structurally closed (balanced root
     *  brackets or closed top-level JSON string). */
    rootClosed: boolean;
    /** True when `spec` came from a prefix candidate rather than a full parse. */
    isPartialPrefix: boolean;
    /** True when the parsed result changed since the previous incremental scan. */
    changed: boolean;
}
/** Single left-to-right pass over the raw body. Tracks the bracket stack
 *  (skipping strings/escapes correctly) and records:
 *  - every position where the prefix is fully balanced (trailing comma or
 *    fence tail) — candidate with an empty closing suffix;
 *  - every top-level `items[]` component close (shallow tier, protected from
 *    eviction by deep nested arrays) and every nested array element close
 *    (deep tier, enabling progressive table rows / nested container items).
 *  Candidates are stratified and bounded to `repairAttemptsLimit`, then
 *  returned longest-first, deduplicated by end. The scan stops at the first
 *  unbalanced close — earlier balanced prefixes remain valid candidates.
 *
 * Exposed for tests (the `scannedChars` diagnostic); not exported from the
 * package entry. The parser calls this exactly once per stateless parse.
 */
export declare function collectPartialCandidates(raw: string): {
    candidates: PartialCandidate[];
    scannedChars: number;
};
/**
 * Per-fence monotonic incremental streaming scanner.
 *
 * Persists bracket-stack and stratified candidate state across streaming frames
 * so each appended chunk scans only the newly arrived bytes (O(N) total across
 * the whole stream instead of O(N²)). Frames with no new closing candidate and
 * an unclosed root short-circuit without calling `JSON.parse`. Any non-monotonic
 * rewrite automatically resets state and falls back to a full scan.
 */
export declare class StreamingPartialScanner {
    private lastText;
    private cursor;
    private inString;
    private escaped;
    private stack;
    private unbalanced;
    private hasRootClose;
    private shallowCandidates;
    private deepCandidates;
    private lastResolvedEnd;
    private lastSpec;
    private lastIsPartialPrefix;
    private _totalScannedChars;
    /** Optional opaque cached resolution stored by `resolveFence` so callers can
     *  detect unchanged resolutions by reference equality. */
    cachedResolution: unknown;
    /** Cumulative characters scanned across monotonic calls (for diagnostics/tests). */
    get totalScannedChars(): number;
    /** Reset all incremental state (called on non-monotonic rewrites or clear). */
    reset(): void;
    /** Whether the root value is structurally closed based on scanned state. */
    isRootClosed(): boolean;
    /** Advance the incremental scan with the latest raw fence body and return
     *  the parsed spec plus structural metadata. */
    parse(raw: string): PartialParseMeta;
}
/**
 * Parse a possibly incomplete genui spec body with structural metadata.
 * Uses `scanner` incrementally when supplied, or performs a single stateless
 * pass otherwise.
 */
export declare function parsePartialGenuiSpecWithMeta(raw: string, scanner?: StreamingPartialScanner): PartialParseMeta;
/**
 * Parse a possibly incomplete genui spec body.
 * @param raw - the fence body as accumulated so far.
 * @returns a spec containing only finished components, or null when nothing
 *   usable has been written yet.
 */
export declare function parsePartialGenuiSpec(raw: string): GenuiSpec | null;
