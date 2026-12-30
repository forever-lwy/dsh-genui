export interface ViewportControlsProps {
    /** 工具栏无障碍名称，默认使用本地化“视口控制”。 */
    ariaLabel?: string;
    /** 方向控制语义：平移（Plot / Mermaid）或旋转（Scene3D）。 */
    mode?: 'pan' | 'rotate';
    onPanLeft?: () => void;
    onPanRight?: () => void;
    onPanUp?: () => void;
    onPanDown?: () => void;
    onZoomOut?: () => void;
    onZoomIn?: () => void;
    onReset?: () => void;
    resetDisabled?: boolean;
    /** 视口状态变化摘要，将自动按 300ms 防抖播报给屏幕阅读器。 */
    statusMessage?: string | undefined;
    className?: string | undefined;
}
/**
 * 共享紧凑视口控制栏原语：
 * 为函数图像、Mermaid 缩放视图与 3D 场景提供一致的单点点击替代操作及防抖实时状态播报。
 */
export declare function ViewportControls({ ariaLabel, mode, onPanLeft, onPanRight, onPanUp, onPanDown, onZoomOut, onZoomIn, onReset, resetDisabled, statusMessage, className, }: ViewportControlsProps): import("react").JSX.Element;
