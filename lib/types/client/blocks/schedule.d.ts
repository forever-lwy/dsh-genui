import type { GenuiSchedule } from '../spec.ts';
import type { GenuiBlockProps } from './state.ts';
type Action = GenuiBlockProps['onAction'];
export declare function ScheduleNode({ node, onAction }: {
    node: GenuiSchedule;
    onAction: Action;
}): import("react").JSX.Element;
export {};
