import type { AnswersState, GenuiBlockProps } from './state.ts';
import type { GenuiAccordion, GenuiBreadcrumb, GenuiCallout, GenuiCode, GenuiCopy, GenuiDiff, GenuiFileTree, GenuiJson, GenuiKeyValue, GenuiMermaid, GenuiPlot, GenuiQuiz, GenuiScene3D, GenuiSteps, GenuiTabs, GenuiTimeline } from '../spec.ts';
/** Callout: a tinted notice box with an optional heading. */
export declare const CalloutNode: import("react").NamedExoticComponent<{
    node: GenuiCallout;
}>;
/** Steps: a vertical progress checklist with an optional current index. */
export declare const StepsNode: import("react").NamedExoticComponent<{
    steps: GenuiSteps;
}>;
/** KeyValue: a definition list for configs and metadata. */
export declare const KeyValueNode: import("react").NamedExoticComponent<{
    node: GenuiKeyValue;
}>;
/** Plot: SVG function plot over the SafeMath evaluator. The series mapping
 * is memoized on the stable spec node and only this plot's persisted parameter
 * values are forwarded, so unrelated sibling-state changes still skip re-renders. */
export declare const PlotNode: import("react").NamedExoticComponent<{
    plot: GenuiPlot;
    answers?: AnswersState | undefined;
    path?: string | undefined;
}>;
/** Diff: 收编 dsh DiffBlock (same path/oldText/newText shape as DiffHunk). */
export declare const DiffNode: import("react").NamedExoticComponent<{
    node: GenuiDiff;
}>;
/** Json: 收编 dsh JsonTree. */
export declare const JsonNode: import("react").NamedExoticComponent<{
    node: GenuiJson;
}>;
/** Code: 收编 dsh CodeBlock with explicit language. */
export declare const CodeNode: import("react").NamedExoticComponent<{
    node: GenuiCode;
}>;
export declare function TabsNode({ tabs, onAction, depth, answers, path }: {
    tabs: GenuiTabs;
    onAction?: GenuiBlockProps['onAction'];
    depth?: number;
    answers?: AnswersState | undefined;
    path?: string;
}): import("react").JSX.Element;
export declare function AccordionNode({ node, onAction, depth, answers, path }: {
    node: GenuiAccordion;
    onAction?: GenuiBlockProps['onAction'];
    depth?: number;
    answers?: AnswersState | undefined;
    path?: string;
}): import("react").JSX.Element;
/** Copy: a one-click copy chip, with an opt-in plain-text preview. The live region is a visually-hidden SIBLING
 * (not inside the button) — button content is atomic to screen readers, so a
 * live region inside it would never announce. */
export declare const CopyNode: import("react").NamedExoticComponent<{
    node: GenuiCopy;
    path?: string;
}>;
/** Mermaid: lazily loaded diagram renderer. */
export declare const MermaidNode: import("react").NamedExoticComponent<{
    node: GenuiMermaid;
}>;
/** Scene3D: three.js WebGL canvas, lazily imported. */
export declare const Scene3DNode: import("react").NamedExoticComponent<{
    node: GenuiScene3D;
}>;
/** Timeline: vertical event list with time markers. */
export declare const TimelineNode: import("react").NamedExoticComponent<{
    node: GenuiTimeline;
}>;
export declare const FileTreeNode: import("react").NamedExoticComponent<{
    node: GenuiFileTree;
}>;
/** Quiz: a self-contained teaching question. Selecting an option marks it
 * correct/incorrect in place and reveals feedback + explanation. With
 * `action`, the chosen answer is ALSO sent back to the model
 * (`{type:'quiz', question, answer, correct}`) so the model can collect or
 * grade it — the in-place judging stays local (no round trip needed). */
export declare const QuizNode: import("react").NamedExoticComponent<{
    node: GenuiQuiz;
    onAction?: GenuiBlockProps["onAction"];
    answers?: AnswersState | undefined;
    path?: string | undefined;
}>;
/** Breadcrumb: path-style navigation trail. */
export declare const BreadcrumbNode: import("react").NamedExoticComponent<{
    node: GenuiBreadcrumb;
}>;
/**
 * Trailing debounce window (ms) for one `[genui-action]` name: rapid
 * repeated interactions on one control (button mashing, switch flipping)
 * collapse into a single action with the LAST payload. Different action
 * names stay independent. The model round-trip takes seconds, so a few
 * hundred ms of trailing delay is imperceptible — and it stops bursts of
 * queued user turns.
 */
