export interface UseLiveStatusOptions {
    /** 防抖毫秒数（如视口平移/缩放播报设为 300ms），默认立即播报。 */
    debounceMs?: number;
}
/**
 * 共享常驻实时状态播报 Hook。
 * 支持防抖以及连续触发相同文案时的清空再写入重置，确保主流屏幕阅读器稳定播报。
 */
export declare function useLiveStatus(options?: UseLiveStatusOptions): {
    message: string;
    announce: (text: string) => void;
    clear: () => void;
};
export interface StatusAnnouncerProps {
    message: string;
    politeness?: 'polite' | 'assertive';
    visuallyHidden?: boolean;
    className?: string | undefined;
    id?: string | undefined;
}
/**
 * 共享常驻实时状态播报容器。
 * 始终挂载在 DOM 中（即使 message 为空），避免条件挂载导致屏幕阅读器漏播。
 */
export declare function StatusAnnouncer({ message, politeness, visuallyHidden, className, id, }: StatusAnnouncerProps): import("react").JSX.Element;
