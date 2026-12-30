import type { GenuiVisual } from '../spec.ts';
export declare const VISUAL_MAX_STATE_BYTES: number;
export declare const VISUAL_MAX_STATE_DEPTH = 4;
export declare const VISUAL_MAX_ACTION_PAYLOAD_BYTES: number;
export declare const VISUAL_ACTION_MIN_INTERVAL_MS = 1500;
export declare const VISUAL_ACTION_MAX_PER_MINUTE = 10;
/** Apply the same key policy to composer summaries and portable visual data. */
export declare const SENSITIVE_VISUAL_KEY: RegExp;
/** Stable state slot for a visual node: explicit `stateId` uses `id@stable`, otherwise `id@fingerprint(source)`. */
export declare function visualStateSlot(id: string, source: string, stable?: boolean): string;
/** Resolve saved visual state, falling back from `id@stable` to `id@fingerprint(source)` for cross-version continuity. */
export declare function resolveVisualState(visualStates: Readonly<Record<string, string>> | undefined, id: string, source: string, stable?: boolean): string | undefined;
export declare function visualSource(node: GenuiVisual): string;
/** Validate that a visual state or action payload is plain JSON within depth & byte limits. */
export declare function validateVisualJsonValue(value: unknown, maxDepth: number, maxBytes: number): {
    ok: true;
    serialized: string;
    parsed: unknown;
} | {
    ok: false;
    reason: 'invalid' | 'too-large';
};
export declare function restoreVisualStates(raw: unknown): Record<string, string>;
