export declare class VisualFileError extends Error {
    readonly status: number;
    constructor(status: number, message: string);
}
/** Kept for API parity; standalone visuals must be inline fragments. */
export declare function visualFileUrl(file: string): string;
/** File-backed fragments cannot be fetched from an offline export. */
export declare function fetchVisualFile(file: string): Promise<string>;
