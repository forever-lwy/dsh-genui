import type { GenuiBlockProps } from '../blocks/state.ts';
export interface ExportableGenuiBlockProps extends GenuiBlockProps {
    usageSurface?: 'inline' | 'tool' | 'sidechat';
    surface?: 'panel' | 'inline';
    streamed?: boolean;
    exportEnabled?: boolean;
    activeToolId?: string | null;
}
/** 在完成态 GenUI 外层显示卡片/节点微调与 artifact 导出菜单。 */
export declare function ExportableGenuiBlock(props: ExportableGenuiBlockProps): import("react").JSX.Element;
