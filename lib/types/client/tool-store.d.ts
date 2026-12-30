import type { GenuiArtifactV1 } from './artifact/types.ts';
import { type BlockInteractionState } from './interaction-store.ts';
export declare const SAVED_TOOLS_STORAGE_KEY = "dsh.genui.tools.v2";
export declare const MAX_SAVED_TOOLS = 50;
export declare const MAX_TOOL_JSON_BYTES: number;
export interface SavedGenuiTool {
    id: string;
    name: string;
    createdAt: number;
    updatedAt: number;
    artifact: GenuiArtifactV1;
}
export type SaveToolErrorCode = 'parse' | 'invalid' | 'limit' | 'too-large' | 'quota' | 'not-found';
export type SaveToolResult = {
    ok: true;
    tool: SavedGenuiTool;
} | {
    ok: false;
    code: SaveToolErrorCode;
};
/** Snapshot getter for `useSyncExternalStore`. */
export declare function listSavedTools(): readonly SavedGenuiTool[];
/** Subscribe to saved tools changes. */
export declare function subscribeSavedTools(listener: () => void): () => void;
/** Look up a saved tool by id. */
export declare function getSavedTool(id: string): SavedGenuiTool | undefined;
/** Save a validated, password-stripped `GenuiArtifactV1` into "My tools". */
export declare function saveToolFromArtifact(artifact: GenuiArtifactV1, customName?: string): SaveToolResult;
/** Parse and validate a `.genui.json` string via `parseGenuiArtifact`, then save as a tool. */
export declare function importToolFromJson(rawJson: string, customName?: string): SaveToolResult;
/** Rename an existing saved tool. */
export declare function renameSavedTool(id: string, nextName: string): boolean;
/** Overwrite an existing saved tool in place (preserving id and createdAt, bypassing MAX_SAVED_TOOLS). */
export declare function updateSavedTool(id: string, artifact: GenuiArtifactV1, options?: {
    name?: string;
}): SaveToolResult;
/** Restore a previously deleted tool (with optional interaction state and original list index). */
export declare function restoreSavedTool(tool: SavedGenuiTool, state?: BlockInteractionState, index?: number): SaveToolResult;
/** Delete a saved tool and clear its isolated `tool:<toolId>` interaction state. */
export declare function deleteSavedTool(id: string): boolean;
/** Reset internal cache (for tests that mutate localStorage directly). */
export declare function invalidateSavedToolsCache(): void;
