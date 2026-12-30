/**
 * File-backed visual contract shared by the Host, the browser renderer, the
 * settings page and the prompt composer. Pure data + validators only: the
 * client bundle imports this module, so no Node APIs here.
 */
/** How the model is told to author `visual` nodes. The renderer accepts both. */
export declare const VISUAL_MODES: readonly ["file", "inline"];
export type VisualMode = (typeof VISUAL_MODES)[number];
/** Default mode: write the fragment to the visual directory and reference it. */
export declare const DEFAULT_VISUAL_MODE: VisualMode;
/** Default directory, relative to DSH_HOME. */
export declare const DEFAULT_VISUAL_DIR_LABEL = "~/.dsh/dsh-genui/visuals";
export declare const DEFAULT_VISUAL_SUBDIR: readonly ["dsh-genui", "visuals"];
/** Upper bound for the configured directory string (schema + settings input). */
export declare const MAX_VISUAL_DIR_CHARS = 512;
/** Largest HTML fragment a file-backed visual may reference. */
export declare const MAX_VISUAL_FILE_BYTES: number;
/** Flat ASCII file name: no slashes, no traversal, `.html` or `.htm` only. */
export declare const VISUAL_FILE_RE: RegExp;
/** Plugin route that serves fragments from the configured visual directory. */
export declare const VISUAL_ROUTE_PATH = "/plugins/@forever-lwy/dsh-genui/visual";
export declare function isVisualMode(value: unknown): value is VisualMode;
export declare function isVisualFileName(value: unknown): value is string;
/** Only the host's file endpoint can supply a workspace HTML visual. */
export declare function isVisualSrc(value: unknown): value is string;
