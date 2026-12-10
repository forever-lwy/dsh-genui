import type { GenuiGantt } from '../spec.ts';
import type { GenuiBlockProps } from './state.ts';
type Action = GenuiBlockProps['onAction'];
export declare function GanttNode({ node, onAction }: {
    node: GenuiGantt;
    onAction: Action;
}): import("react").JSX.Element;
export {};
