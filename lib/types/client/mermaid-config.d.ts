import { type MermaidSizeConfig } from '../shared/mermaid-size.ts';
/** Structural view of the host's shared config form (see settings.tsx). */
export interface MermaidSizeSource {
    getSnapshot(): {
        value: Record<string, unknown> | undefined;
    };
    subscribe(listener: () => void): () => void;
}
/** Update the live sizing (tests and host binding); invalid input falls back to defaults. */
export declare function setMermaidSizeConfig(next: Partial<Record<keyof MermaidSizeConfig, unknown>> | undefined): void;
/** Follow one host config form: every committed settings change reaches open cards. */
export declare function bindMermaidSizeConfig(source: MermaidSizeSource): () => void;
/** Current sizing; re-renders the card when the host settings change. */
export declare function useMermaidSizeConfig(): MermaidSizeConfig;
