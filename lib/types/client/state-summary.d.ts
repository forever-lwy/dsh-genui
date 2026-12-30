import type { BlockInteractionState, ViewFocusContext } from './interaction-store.ts';
import type { GenuiSpec } from './spec.ts';
export declare const MAX_SUMMARY_ENTRIES = 16;
export declare const MAX_SUMMARY_CHARS = 600;
export interface StateSummaryEntry {
    key: string;
    value: string;
}
export interface SanitizedStateSummary {
    entries: StateSummaryEntry[];
    text: string;
    count: number;
    truncated: boolean;
}
export interface RefinableNodeInfo {
    id: string;
    type: string;
    label: string;
}
/** Extract a deterministic, secret-free, visibility-aware state summary from a spec + snapshot. */
export declare function extractSanitizedStateSummary(spec: GenuiSpec, state: BlockInteractionState | undefined): SanitizedStateSummary;
/** Enumerate visible, non-secret named nodes that can be targeted for node-level refinement. */
export declare function collectRefinableNodes(spec: GenuiSpec, state?: BlockInteractionState, maxItems?: number): RefinableNodeInfo[];
/** Validate that a recorded `viewFocus` still points to a visible, non-secret node in `spec`. */
export declare function resolveValidViewFocus(spec: GenuiSpec, state: BlockInteractionState | undefined): ViewFocusContext | undefined;
/** Collect distinct component types present in the spec for concise card identification. */
export declare function summarizeSpecComponents(spec: GenuiSpec, maxTypes?: number): string[];
/** Build composer draft prefix for "Continue with state" (panel or inline card). */
export declare function buildContinueWithStateDraft(spec: GenuiSpec, state: BlockInteractionState | undefined, options?: {
    surface?: 'panel' | 'inline';
}): string;
/** Build composer draft prefix for card-level or node-targeted "Refine this card". */
export declare function buildCardRefineDraft(spec: GenuiSpec, state: BlockInteractionState | undefined, options?: {
    targetNodeId?: string;
    surface?: 'panel' | 'inline';
}): string;
