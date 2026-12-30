/**
 * Interaction-state store: durable per-block GenUI interaction state
 * (radio answers, checkbox groups, submit lock, input/textarea values) in
 * localStorage.
 *
 * LOCAL-FIRST persistence: a ```dsh-ui block's interactive state survives
 * page refresh and session reopen because it is keyed by
 * `session + block slot + content fingerprint` — replaying the same message
 * (same content) restores the exact state, while NEW content (换题, edited
 * spec) gets a fresh key and thus a clean slate. Different messages never
 * share state because their content fingerprints differ.
 *
 * Bounded: at most MAX_BLOCKS entries, LRU-evicted on write; each block's
 * payload is small (answer maps + a few field values).
 * @module @forever-lwy/dsh-genui/client/interaction-store
 */
/** Bounded, non-form focus context silently recorded when clicking a chart/table/diagram item. */
export interface ViewFocusContext {
    nodeId?: string;
    nodeType: 'chart' | 'echart' | 'table' | 'diagram';
    label: string;
    value?: string;
}
/** Durable state of one UI block. */
export interface BlockInteractionState {
    /** group → chosen option label (radio aggregation answers). */
    answers?: Record<string, string>;
    /** group → 已选的来源文案模板（复选框稳定身份）。空数组表示用户已清空选项，刷新后不恢复默认勾选。 */
    multiAnswers?: Record<string, string[]>;
    /** True after a local grading: the paper stays graded across refresh. */
    locked?: boolean;
    /** field id → current value (input/textarea with an `id`). */
    fields?: Record<string, string>;
    /** visual id@fingerprint or id@stable → serialized bounded JSON state (≤ 16 KiB). */
    visualStates?: Record<string, string>;
    /** quiz key → chosen option index. */
    quizAnswers?: Record<string, number>;
    /** Identity of each answered question, including the order of its choices. */
    quizVersions?: Record<string, string>;
    /** Latest sanitized data-point or table-row selection for refine / continue drafts (never part of form submit). */
    viewFocus?: ViewFocusContext;
}
/** Return the monotonic clear epoch for a state key (0 if never cleared). */
export declare function getBlockClearEpoch(stateKey: string): number;
/**
 * Determine whether a block interaction state has no meaningful user changes.
 * Explicit clears (`fields: { id: '' }` or `multiAnswers: { g: [] }`) are
 * intentionally treated as non-empty so defaults do not resurrect on reload.
 */
export declare function isEmptyBlockState(state: BlockInteractionState | null | undefined): boolean;
/** Detect browser storage quota errors across Chromium, Firefox, Safari, and jsdom. */
export declare function isQuotaExceededError(error: unknown): boolean;
/** Load a block's durable state, or null when absent/corrupt. */
export declare function loadBlockState(stateKey: string): BlockInteractionState | null;
/** Save a block's durable state (LRU: touched keys move to the front). */
export declare function saveBlockState(stateKey: string, state: BlockInteractionState): void;
/** Forget a block's durable state (e.g. after a reset-to-empty). */
export declare function clearBlockState(stateKey: string): void;
/**
 * Deterministic content fingerprint (djb2) for a block's raw fence body.
 * Two render passes of the SAME content share a fingerprint (state restores);
 * edited content gets a new one (fresh state). Not a security hash — the
 * store only uses it for equality/identity.
 */
export declare function fingerprint(raw: string): string;
/** Build a session-scoped durable state key for a card declaring an explicit `stateId`. */
export declare function sessionStateKey(sessionId: string, stateId: string): string;
/** Build the durable state key for a fence block: prefers `sessionId + stateId`
 *  when `stateId` is declared, otherwise falls back to session + fence slot + content fingerprint. */
export declare function fenceStateKey(sessionId: string, fenceKey: number | string, raw: string, stateId?: string): string;
/** Build the durable state key for a panel publish (prefers `sessionId + stateId`, else content-keyed). */
export declare function panelStateKey(sessionId: string, raw: string, stateId?: string): string;
/** Build the durable state key for a render_ui tool card (call-keyed). */
export declare function toolStateKey(sessionId: string, callId: string): string;
/** Build the cross-session durable state key for a saved personal tool. */
export declare function savedToolStateKey(toolId: string): string;
