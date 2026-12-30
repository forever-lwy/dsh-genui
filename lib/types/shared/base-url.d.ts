/**
 * Pure `baseUrl` validation shared between the Host plugin and the browser
 * client. Keep free of Node and host imports.
 */
/** Whether a normalized base is an absolute http(s) prefix the Host can also use. */
export declare function isAbsoluteBaseUrl(base: string): boolean;
/**
 * Normalize and validate the configured base prefix (no trailing slash).
 * Absolute values must be http(s) without credentials, query, or fragment;
 * every other value must be a plain path prefix without a leading slash, so
 * `javascript:` / `data:` / protocol-relative values can never reach a URL and
 * a prefix can never silently re-anchor to the origin root. Empty means unset.
 */
export declare function normalizeBaseUrl(raw: string): string;
