import type { GenuiVisual } from '../spec.ts';
import type { AnswersState, GenuiBlockProps } from './state.ts';
export declare const VISUAL_LOAD_TIMEOUT_MS = 8000;
export declare function VisualNode({ node, onAction, answers, }: {
    node: GenuiVisual;
    onAction?: GenuiBlockProps['onAction'] | undefined;
    answers?: AnswersState | undefined;
}): import("react").JSX.Element;
