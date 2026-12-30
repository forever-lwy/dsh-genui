import { type ReactNode } from 'react';
export declare function ChartZoomButton({ onClick }: {
    onClick: () => void;
}): import("react").JSX.Element;
interface MermaidZoomDialogProps {
    /** The same sanitized SVG string the card already shows; never re-rendered. */
    readonly html?: string | undefined;
    /** Optional React content to display in the zoom stage (for non-HTML charts/images). */
    readonly children?: ReactNode;
    /** Optional custom dialog title (defaults to block.mermaidZoom). */
    readonly title?: string | undefined;
    readonly open: boolean;
    readonly onClose: () => void;
    readonly onExportPng?: (() => void | Promise<void>) | undefined;
    readonly onExportSvg?: (() => void | Promise<void>) | undefined;
}
/**
 * Full-size viewer for one rendered Mermaid diagram.
 *
 * The dialog stays inside the block subtree rather than portalling to
 * document.body, so it inherits the host theme tokens (the same choice the
 * single-image viewer makes) and works unchanged in a standalone artifact.
 * Only CSS transforms move the diagram: no second mermaid.render, no bitmap.
 */
export declare function MermaidZoomDialog({ html, children, title, open, onClose, onExportPng, onExportSvg }: MermaidZoomDialogProps): ReactNode;
export {};
