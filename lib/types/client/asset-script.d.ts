/** Default script load timeout (ms) to prevent indefinite stalls on hung networks/proxies. */
export declare const ASSET_LOAD_TIMEOUT_MS = 15000;
export interface MermaidRenderDocument {
    document: Document;
    remove: () => void;
}
/** Load an engine in the same document where it will run. */
export declare function loadAssetScript(owner: Document, src: string, file: string, key: string, timeoutMs?: number): Promise<unknown>;
/** Mermaid measures inside its own document to avoid the transcript's style cascade. */
export declare function createMermaidRenderDocument(): MermaidRenderDocument;
