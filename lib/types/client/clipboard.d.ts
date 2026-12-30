/**
 * Copy plain text to the system clipboard, falling back to a hidden textarea
 * when the async Clipboard API is unavailable or rejects.
 */
export declare function writeCopyText(text: string): Promise<boolean>;
