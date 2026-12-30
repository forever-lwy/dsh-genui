/** Shared rich text for GenUI labels and content. Data values stay unchanged. */
import { type ReactNode } from 'react';
import { hasInlineMarkup, hasInlineMath } from './inline-math.ts';
export { hasInlineMarkup, hasInlineMath };
/** Render safe phrasing content, usable in headings, buttons and labels too. */
export declare function renderInline(text: string, allowLinks?: boolean | 'file', depth?: number): ReactNode;
