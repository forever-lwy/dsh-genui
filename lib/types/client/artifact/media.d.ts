import type { GenuiSpec } from '../spec.ts';
interface GenuiMediaRef {
    src: string;
    set: (next: string) => void;
    image: boolean;
}
/** DSH Desktop serves its Web UI and file API on this protocol. */
export declare function isDesktopMediaUrl(url: URL): boolean;
export declare const DEFAULT_MAX_IMAGE_BYTES: number;
export declare const DEFAULT_MAX_TOTAL_BYTES: number;
export declare const DEFAULT_MAX_INLINED_IMAGES = 20;
export declare const DEFAULT_MEDIA_CONCURRENCY = 6;
export declare const DEFAULT_MEDIA_TIMEOUT_MS = 10000;
/** Safe raster image MIME types allowed for inline data URLs (excludes image/svg+xml). */
export declare const SAFE_INLINE_IMAGE_MIMES: ReadonlySet<string>;
export interface InlineStandaloneMediaOptions {
    /** Decide whether a same-origin URL path is eligible for inlining. Defaults to `/api/file`. */
    isAllowedPath?: (url: URL) => boolean;
    /** Maximum bytes allowed for a single inlined image. Defaults to 2 MiB. */
    maxImageBytes?: number;
    /** Maximum total bytes across all inlined images. Defaults to 8 MiB. */
    maxTotalBytes?: number;
    /** Maximum number of images to inline. Defaults to 20. */
    maxImages?: number;
    /** Maximum concurrent media fetch requests. Defaults to 6. */
    concurrency?: number;
    /** Per-request timeout in milliseconds. Defaults to 10s. */
    timeoutMs?: number;
    /** Allowed image MIME types. Defaults to safe raster image formats. */
    allowedMimeTypes?: ReadonlySet<string>;
}
/** Default same-origin path whitelist: only host file endpoint (`/api/file`). */
export declare function isDefaultAllowedMediaPath(url: URL): boolean;
/** Check whether any media reference points to the current origin or a local relative path. */
export declare function hasSameOriginMedia(urls: readonly string[], baseURI?: string): boolean;
/** Collect every writable media field, including fields that are not nodes. */
export declare function collectGenuiMediaRefs(spec: GenuiSpec): GenuiMediaRef[];
/** Read same-origin images with the active host session. The HTML stores each source once. */
export declare function inlineStandaloneMedia(spec: GenuiSpec, baseURI: string, fetchImpl?: typeof fetch, options?: InlineStandaloneMediaOptions): Promise<Map<string, string>>;
export declare const DEFAULT_MAX_VISUAL_BYTES: number;
export declare const DEFAULT_MAX_TOTAL_VISUAL_BYTES: number;
export declare const DEFAULT_MAX_INLINED_VISUALS = 8;
export interface InlineStandaloneVisualOptions {
    /** Decide whether a same-origin URL path is eligible for inlining. Defaults to `/api/file`. */
    isAllowedPath?: (url: URL) => boolean;
    /** Maximum bytes allowed for a single inlined visual HTML file. Defaults to 512 KiB for workspace documents and 1 MiB for plugin files. */
    maxFileBytes?: number;
    /** Maximum total bytes across all inlined visual HTML files. Defaults to 2 MiB. */
    maxTotalBytes?: number;
    /** Maximum number of file-backed visuals to inline. Defaults to 8. */
    maxFiles?: number;
    /** Per-request timeout in milliseconds. Defaults to 10s. */
    timeoutMs?: number;
}
/** Collect all file-backed visual sources (plugin file keys and workspace URLs). */
export declare function collectGenuiVisualSrcs(spec: GenuiSpec): string[];
/**
 * Read same-origin plugin fragments and `/api/file` HTML documents referenced by file-backed `visual`
 * nodes so standalone HTML exports can render offline without HTTP 503.
 * Enforces the endpoint-specific MIME type, per-file/total byte budgets, and per-request timeout.
 */
export declare function inlineStandaloneVisuals(spec: GenuiSpec, baseURI: string, fetchImpl?: typeof fetch, options?: InlineStandaloneVisualOptions): Promise<Map<string, string>>;
export {};
