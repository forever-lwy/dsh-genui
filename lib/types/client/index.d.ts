/**
 * dsh-genui browser half: the ```dsh-ui fence renderer, the keyed toolview
 * for the `render_ui` tool, and the session panel dock.
 *
 * Fence rendering uses DSH's language-keyed Markdown fence layers. The host
 * owns discovery, streaming and React lifetime; GenUI owns its render tree and
 * session-scoped actions.
 *
 * The renderer parses the fence body with the partial parser: while the reply
 * streams, every FINISHED component appears the moment its JSON object
 * closes, so the UI assembles top-down before the fence (or reply) completes.
 * A body with no finished component yet falls back to a plain code block.
 * @module @forever-lwy/dsh-genui/client
 */
import type { Context } from '@deepseek-ai/cordis';
import './tokens.module.css';
export { detectPrefetchEnginesFromRaw, detectPrefetchEnginesFromSpec, prefetchEnginesForRaw, prefetchEnginesForSpec, prefetchGenuiAsset, prefetchGenuiAssets, type PrefetchableEngine, } from './asset-prefetch.ts';
/** Cordis client entry: install the fence renderer on boot, the keyed
 * toolview for the render_ui tool, and the session panel dock; returning the
 * disposers lets cordis tear all registrations down on plugin unload. */
export declare function apply(ctx: Context): () => void;
export type { SidechatSurface, SidechatSurfaceService } from './sidechat-surface.tsx';
export declare const inject: string[];
/** Trusted host configuration, separate from model-authored JSON. */
export { GenuiMapContext, setGenuiMapConfig } from './map-config.ts';
export type { GenuiMapConfig, GenuiMapStyle } from './map-config.ts';
