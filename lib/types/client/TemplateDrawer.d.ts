import { type BlockInteractionState } from './interaction-store.ts';
import { type SavedGenuiTool } from './tool-store.ts';
export interface TemplateDrawerProps {
    /** Try it: insert the template instruction into the composer draft. */
    onUse: (instruction: string) => void;
    /** Open a saved personal tool directly in the panel without calling the LLM. */
    onOpenTool?: (tool: SavedGenuiTool) => void;
    /** Called right after deleting a tool so the panel can offer a 5-second undo bar. */
    onDeleteTool?: (tool: SavedGenuiTool, state: BlockInteractionState | undefined, index: number) => void;
    /** Pre-filled search query from `/panel tool <keyword>`. */
    initialToolQuery?: {
        query: string;
        token: number;
    };
    /** Which drawer is open (template center / my tools / trophies), driven by the header. */
    tab: 'templates' | 'tools' | 'achievements';
}
export declare function TemplateDrawer({ onUse, onOpenTool, onDeleteTool, initialToolQuery, tab }: TemplateDrawerProps): import("react").JSX.Element;
