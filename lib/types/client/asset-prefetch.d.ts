import type { GenuiSpec } from './spec.ts';
export type PrefetchableEngine = 'mermaid' | 'three' | 'katex';
/**
 * Inject a single low-priority `<link rel="prefetch" as="script">` for the
 * requested heavy engine. Idempotent and skips when `saveData` is enabled or
 * the engine is already loaded / loading.
 */
export declare function prefetchGenuiAsset(engine: PrefetchableEngine): void;
/** Prefetch the specified heavy engines (defaults to `['mermaid', 'three']`). */
export declare function prefetchGenuiAssets(engines?: Iterable<PrefetchableEngine>): void;
/**
 * Lightweight O(n) probe on partial or complete raw `dsh-ui` fence text to
 * detect whether `mermaid` or `scene3d` nodes have appeared.
 */
export declare function detectPrefetchEnginesFromRaw(raw: string): PrefetchableEngine[];
/** Trigger single-asset prefetch for any heavy engine detected in raw fence text. */
export declare function prefetchEnginesForRaw(raw: string): void;
/** Recursively detect heavy engine prefetch needs in a parsed `GenuiSpec`. */
export declare function detectPrefetchEnginesFromSpec(spec: GenuiSpec): PrefetchableEngine[];
/** Trigger single-asset prefetch for any heavy engine present in a resolved `GenuiSpec`. */
export declare function prefetchEnginesForSpec(spec: GenuiSpec): void;
