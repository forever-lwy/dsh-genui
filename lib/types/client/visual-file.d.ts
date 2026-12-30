/**
 * The plugin serves plain text fragments. The host file route supplies HTML.
 * The renderer displays both in the same sandboxed srcdoc as inline visuals.
 */
export declare class VisualFileError extends Error {
    readonly status: number;
    constructor(status: number, message: string);
}
/** URL of one visual fragment on the plugin's Host route. */
export declare function visualFileUrl(file: string): string;
/** Fetch one fragment, never from an HTTP cache: the model may rewrite the file between turns. */
export declare function fetchVisualFile(file: string, signal?: AbortSignal, hostFile?: boolean): Promise<string>;
