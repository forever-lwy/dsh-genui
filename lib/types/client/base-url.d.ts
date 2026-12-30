/** Structural view of the host's shared config form (see settings.tsx). */
export interface BaseUrlSource {
    getSnapshot(): {
        value: Record<string, unknown> | undefined;
    };
    subscribe(listener: () => void): () => void;
}
/** React and non-React consumers follow committed prefix changes. */
export declare function subscribeGenuiBaseUrl(listener: () => void): () => void;
/**
 * Update the live prefix. Invalid input is treated as unset and warned instead
 * of thrown: a client exception would break asset loading and rendering,
 * whereas the Host mint route can fail loud (HTTP 400) on the same value.
 */
export declare function setGenuiBaseUrl(raw: unknown): void;
/**
 * Prefix one root-relative plugin path. An absolute base is used as-is; a
 * relative one resolves against `document.baseURI` so a path-prefixed gateway
 * inherits its prefix.
 */
export declare function genuiUrl(path: string): string;
/** Follow one host config form: every committed settings change reaches later requests. */
export declare function bindGenuiBaseUrl(source: BaseUrlSource): () => void;
