import type { GenuiSpec } from '../client/spec.ts';
export interface InlineContentWarning {
    path: string;
    kind: 'fenced_code' | 'markdown_table';
    replacement: 'code' | 'table';
}
/**
 * 显式豁免块级 Markdown 诊断的原生组件及豁免理由。
 * 这些组件按原文展示代码/数据/社交草稿，或不含需要行内 Markdown 解析的可见文本字段。
 */
export declare const INLINE_CONTENT_EXEMPT_REASONS: {
    readonly code: "raw code block displays fenced code literally";
    readonly mermaid: "raw Mermaid diagram source";
    readonly diff: "raw file diff text";
    readonly json: "raw JSON value tree";
    readonly spacer: "empty layout spacer with no visible text fields";
    readonly icon: "glyph identifier and plain accessible label";
    readonly avatar: "plain initials/name badge without inline Markdown rendering";
    readonly 'file-tree': "file and directory path names";
    readonly 'x-post': "raw social post preview displayed verbatim without Markdown parsing";
    readonly 'linkedin-post': "raw social post preview displayed verbatim without Markdown parsing";
};
/** 已登记块级 Markdown 诊断检查的原生组件类型集合。 */
export declare const INLINE_CONTENT_CHECKED_TYPES: ReadonlySet<string>;
/** 显式豁免块级 Markdown 诊断的原生组件类型集合。 */
export declare const INLINE_CONTENT_EXEMPT_TYPES: ReadonlySet<string>;
/** 按组件结构检查需要块级内容诊断的 canonical 显示字段。 */
export declare function collectInlineContentWarnings(spec: GenuiSpec): InlineContentWarning[];
