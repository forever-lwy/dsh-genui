/**
 * Session GenUI panel store: folds stable per-source panel operations into
 * one read-only snapshot per session. The toolview and the settled-fence
 * publisher submit operations (`replace`/`append`) carrying a stable
 * sourceId and a three-part order; the store deduplicates by source, sorts
 * by order, applies a deterministic fold under a node/append budget, and
 * notifies subscribers only when the folded snapshot actually changes.
 *
 * Ordering: no "last caller wins", no Infinity. Operations from DIFFERENT
 * sources always both apply; replays of the same source are idempotent; a
 * later replace resets everything earlier; an append beyond the budget is
 * remembered as an overflow barrier so an out-of-order earlier replace can
 * re-fold deterministically. A local `/panel` override (default panel or
 * clear) is the fold base and blocks every replay at/below the highest
 * message seq seen so far — old history can never resurrect the panel.
 *
 * Scale limits live in `PANEL_LIMITS` (adjustable defaults, not law — see
 * docs/plans/2026-08-12-dsh-genui-design-optimization.md). Budget
 * rejections are DETERMINISTIC (no LRU eviction: eviction would make the
 * fold depend on arrival order).
 *
 */
import type { GenuiSpec } from './spec.ts';
export { mergePanelSpecs, patchPanelSpecs } from '../shared/panel-merge.ts';
/** Panel scale limits — adjustable defaults (design doc: scale limits are
 *  configurable, not law). Folds read the CURRENT limits, so tuning applies
 *  from the next operation on. */
export declare const PANEL_LIMITS: {
    /** Max nodes in the folded panel snapshot. */
    readonly maxNodes: 200;
    /** Max append/patch operations kept after the latest replace. */
    readonly maxAppends: 200;
};
type PanelLimits = {
    maxNodes: number;
    maxAppends: number;
};
/** Override the panel limits (operator tuning / tests). Applied at the next fold. */
export declare function setPanelLimits(next: Partial<PanelLimits>): void;
/** Three-part stable order: [messageSeq, textBlockIndex, fenceIndex]. */
export type PanelOrder = readonly [number, number, number];
/** One persistent panel operation from a settled source. */
export interface PanelOperation {
    /** Stable source identity (fence source id or `['render_ui', callId]`). */
    sourceId: string;
    order: PanelOrder;
    mode: 'replace' | 'append' | 'patch';
    spec: GenuiSpec;
}
export type PanelOperationStatus = 'accepted' | 'idempotent' | 'blocked' | 'overflow' | 'invalid';
/**
 * Submit one panel operation. Idempotent per sourceId; ordering and budget
 * per the module doc. Returns the outcome so callers can diagnose once per
 * source (e.g. "panel at its node/appends budget — send a replace").
 */
export declare function applyPanelOperation(sessionId: string, op: PanelOperation): PanelOperationStatus;
/**
 * Apply the local `/panel` override: `spec` (the default panel) or null
 * (clear) becomes the fold base, and every operation at/below the highest
 * message seq seen so far is dead — old history replays cannot resurrect
 * the panel. A later real operation (order[0] > barrier) replaces or merges
 * into the override as usual.
 */
export declare function setLocalPanel(sessionId: string, spec: GenuiSpec | null, options?: {
    toolId?: string | null;
}): void;
/** Log one budget-overflow diagnostic per source (replays stay silent). */
export declare function diagnosePanelBudget(sessionId: string, sourceId: string): void;
/** Tear down a session's panel state (session destroy / hard clear). Memory
 * only: drops the in-memory record, the session's expand token, and overflow
 * diagnostics, so a long-lived app never accumulates per-session state for
 * closed sessions. The localStorage entry SURVIVES — reopening the session
 * restores the panel instantly (that is the persistence feature); an explicit
 * user clear goes through setLocalPanel(null), which persists the cleared
 * state + barrier. */
export declare function clearSessionPanel(sessionId: string): void;
/** Current folded spec for a session (useSyncExternalStore getSnapshot).
 * Lazily hydrates from localStorage on first access after a reload. */
export declare function getPanelSpec(sessionId: string): GenuiSpec | null;
/** 返回面板状态标识；收藏工具使用跨会话独立的 `tool:<toolId>`，其余沿用会话内容标识。 */
export declare function getPanelStateKey(sessionId: string): string | undefined;
/** 返回当前面板绑定的收藏工具 ID，普通会话面板返回 null。 */
export declare function getPanelToolId(sessionId: string): string | null;
/** 返回追加操作的当前错误；较早操作解决依赖后会清除错误。 */
export declare function getPanelOperationError(sessionId: string, sourceId: string): string | null;
/** Subscribe to panel changes. Returns the disposer. */
export declare function subscribePanel(listener: () => void): () => void;
export interface PanelExpandRequest {
    readonly token: number;
    readonly drawer?: 'templates' | 'tools';
    readonly query?: string;
}
/** Request the panel dock to expand for a session (e.g. the /panel command). */
export declare function requestPanelExpand(sessionId: string): void;
/** Request the panel dock to expand directly to a drawer tab (optionally with a search query). */
export declare function requestPanelDrawer(sessionId: string, drawer: 'templates' | 'tools', query?: string): void;
/** Current expand request for a session (useSyncExternalStore getSnapshot). */
export declare function getPanelExpandRequest(sessionId: string): PanelExpandRequest;
/** Current expand token for a session (useSyncExternalStore getSnapshot). */
export declare function getPanelExpandToken(sessionId: string): number;
/** Subscribe to expand requests. Returns the disposer. */
export declare function subscribePanelExpand(listener: () => void): () => void;
/** Visible panel-level notice (e.g. `/panel <instruction>` send failure + retry). */
export interface PanelNotice {
    readonly kind: 'error';
    readonly message: string;
    readonly retry?: () => void | Promise<void>;
}
/** Set or clear a session's panel notice. */
export declare function setPanelNotice(sessionId: string, notice: PanelNotice | null): void;
/** Current panel notice for a session (useSyncExternalStore getSnapshot). */
export declare function getPanelNotice(sessionId: string): PanelNotice | null;
/** Subscribe to panel notice changes. Returns the disposer. */
export declare function subscribePanelNotice(listener: () => void): () => void;
