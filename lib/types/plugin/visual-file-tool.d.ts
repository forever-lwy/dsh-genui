/**
 * The `write_visual_file` model tool: saves one file-backed visual fragment
 * under an immutable, content-versioned name and returns the exact file to put
 * in the `visual` fence. Because each save of changed content gets a new file,
 * older messages keep rendering the content they originally referenced.
 */
import type { ToolDefinition } from '@deepseek-ai/dsh-tools';
/** Build the versioned file writer tool; `getDir` reads the live configured directory. */
export declare function createWriteVisualFileTool(getDir: () => string): ToolDefinition;
