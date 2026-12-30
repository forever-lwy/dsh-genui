export interface ChartSummaryItem {
    label: string;
    value: string;
}
/**
 * 原生图表无障碍文本数据摘要：
 * 使用视觉隐藏的语义列表供屏幕阅读器读取全部数据点，避免与同卡片内数据表的 role="table" 产生冲突。
 */
export declare function ChartDataSummary({ id, items }: {
    id: string;
    items: readonly ChartSummaryItem[];
}): import("react").JSX.Element | null;
