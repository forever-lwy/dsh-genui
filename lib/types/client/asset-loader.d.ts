/**
 * Asset-bundle loader: fetches one of the plugin's lazy engine bundles
 * (`lib/assets/mermaid.js` / `lib/assets/three.js`) by script injection and
 * hands back the engine surface the bundle registered on
 * `window.__GenuiAssets__`.
 *
 * The bundles are served by the plugin's OWN node-half HTTP route
 * (`/plugins/@forever-lwy/dsh-genui/assets/*`), registered through the host
 * webserver service — no host source change needed, and the longest-prefix
 * rule lets this route win over the generic `/plugins` bundle route. Each
 * file is loaded at most once per page (promise memoized); a rejection is
 * final for the page (the node's fallback UI takes over).
 *
 * The rev query rides the boot graph: the plugin's own row in
 * `window.__DSH_BOOT__` carries the client bundle rev, so a plugin rebuild
 * busts the asset cache together with the main bundle. Absent graph = no
 * query and the route answers `no-cache` (still revalidated by ETag); with a
 * rev the URL names one build, so the route marks it immutable.
 * @module @forever-lwy/dsh-genui/client/asset-loader
 */
export type GenuiAssetName = 'mermaid' | 'three' | 'echarts-core' | 'echarts-full' | 'icons' | 'maplibre' | 'katex';
export interface LoadGenuiAssetOptions {
    /** Explicit user-initiated retry: bypass the 3-second failure cooldown. */
    bypassCooldown?: boolean;
}
/** Short per-asset cooldown after failure to prevent request storms on missing routes. */
export declare const ASSET_RETRY_COOLDOWN_MS = 3000;
/** Set once before rendering when the host bundles engines locally. */
export declare function setGenuiAssetBase(baseURL: string): void;
/** Resolve an asset URL, appending the bundle rev for cache busting when the
 * boot graph exposes it. A configured `baseUrl` prefixes the path and keeps
 * the rev query; an embedded base still wins. */
export declare function assetUrl(file: string): string;
/** Whether an asset is already registered globally or has an active/resolved load. */
export declare function isGenuiAssetActive(name: GenuiAssetName): boolean;
/**
 * Load one asset bundle and return the engines it registered. Memoized per
 * file while active or succeeded; failures evict the pending entry, clean up
 * any injected script/iframe, and enter a short cooldown window before
 * allowing automatic retry on subsequent requests.
 * @param name - 'mermaid', 'three', 'echarts-core', 'echarts-full', 'icons', or 'maplibre'.
 * @returns the registered engine surface.
 */
export declare function loadGenuiAsset<T>(name: GenuiAssetName, options?: LoadGenuiAssetOptions): Promise<T>;
