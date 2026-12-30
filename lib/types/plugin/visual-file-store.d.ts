/**
 * Host-side storage for file-backed visuals: directory creation, immutable
 * versioned saves for the model tool, and containment checks for the route.
 * Every filesystem target is resolved and checked against the visual root so
 * symlinks cannot read or write outside the configured directory.
 */
/** Create the visual directory when possible; report whether it is writable. */
export declare function ensureVisualDir(dir: string): boolean;
/** Canonical root-relative containment check (never string-prefix matching). */
export declare function isInsideDir(root: string, target: string): boolean;
/**
 * Resolve the real target of one flat visual file and require it to stay inside
 * the real visual directory. A symlink pointing outside is rejected even when
 * the link itself sits in the visual directory.
 */
export declare function resolveVisualTarget(directory: string, file: string): Promise<string>;
export interface SavedVisualFragment {
    readonly file: string;
    readonly bytes: number;
}
/**
 * Save a fragment under a content-versioned immutable file name. Identical
 * content/name is idempotent; changed content always gets a new file, so an
 * older fence keeps rendering its original content. Existing entries are never
 * overwritten (O_EXCL write).
 */
export declare function saveVisualFragment(directory: string, content: string, name?: string): Promise<SavedVisualFragment>;
