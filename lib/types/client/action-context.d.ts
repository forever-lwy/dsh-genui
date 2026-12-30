import type { Context } from 'react';
/** Delivery outcome reported by a host action channel. */
export type GenuiActionStatus = 'sent' | 'failed' | 'unavailable';
/** Structured receipt returned by host action channels (`conversation.send`). */
export interface GenuiActionResult {
    status: GenuiActionStatus;
    /** Optional concise reason when delivery failed or the session was unavailable. */
    error?: string;
}
/** v2 action handler: component action + its collected data.
 *  Host channels return `Promise<GenuiActionResult>`; legacy/test callers may
 *  return `void` (treated as synchronously delivered). */
export type GenuiActionHandler = (action: string, payload: Record<string, unknown>) => void | GenuiActionResult | Promise<GenuiActionResult>;
/** Runtime guard for thenables returned by async action handlers. */
export declare function isPromiseLike<T>(value: unknown): value is PromiseLike<T>;
/** Extract a concise, safe error message from an unknown rejection value. */
export declare function extractActionError(err: unknown): string | undefined;
/** Normalize a handler return value into a structured `GenuiActionResult`. */
export declare function normalizeActionResult(value: unknown): GenuiActionResult;
/** Shared action context owned by this plugin. */
export declare const GenuiActionContext: Context<GenuiActionHandler | undefined>;
/** Read the installed action handler, if any. */
export declare function useGenuiAction(): GenuiActionHandler | undefined;
/** Session identity owned by the surrounding inline block, panel, or tool card. */
export declare const GenuiSessionContext: Context<string | undefined>;
/** Read the owning session id, or undefined outside a session-scoped render. */
export declare function useGenuiSessionId(): string | undefined;
/** Optional composer draft writer (`conversation.input.for(scope).setDraft`).
 *  Returns `true` when the host accepted the draft, `false` when unavailable. */
export type GenuiDraftHandler = (text: string) => boolean | void;
/** Shared composer draft context owned by this plugin. */
export declare const GenuiDraftContext: Context<GenuiDraftHandler | undefined>;
/** Read the installed composer draft handler, if any. */
export declare function useGenuiDraft(): GenuiDraftHandler | undefined;
