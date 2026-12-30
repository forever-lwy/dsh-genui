/**
 * On-demand KaTeX engine loader with singleton promise & subscriber notifications.
 *
 * Mirrors `icon-lazy.ts`: when `window.__GenuiAssets__.katex` is already
 * registered (standalone export preload or earlier formula on the same page),
 * `resolveKatex()` answers synchronously with zero async flicker. Otherwise
 * `ensureKatex()` triggers a single `loadGenuiAsset('katex')` request and
 * notifies mounted `InlineMath` nodes upon completion.
 * @module @forever-lwy/dsh-genui/client/katex-lazy
 */
import type { KatexOptions } from 'katex';
export interface KatexAssetApi {
    render: (expression: string, baseNode: HTMLElement, options?: KatexOptions) => void;
}
/** Resolve the KaTeX render API synchronously if already loaded or preloaded. */
export declare function resolveKatex(): KatexAssetApi | undefined;
/** Subscribe to the one-shot KaTeX bundle load. Returns an unsubscribe function. */
export declare function onKatexLoaded(listener: () => void): () => void;
/**
 * Fetch the KaTeX engine bundle once. On failure, clears the local pending
 * handle so subsequent mounts can retry once the asset loader's cooldown
 * expires, without crashing or blocking the surrounding UI.
 */
export declare function ensureKatex(): Promise<void>;
