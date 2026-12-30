/** Fixed bottom stack: the queue rendered FIFO as a vertical stack. */
export declare function AchievementToasts(): import("react").DetailedReactHTMLElement<{
    className: string | undefined;
    role: "status";
    'aria-live': "polite";
    'aria-atomic': "false";
    'data-genui-achievement-toasts': boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocus: () => void;
    onBlur: (event: React.FocusEvent<HTMLDivElement>) => void;
}, HTMLElement>;
/** Mount the toast stack (called from apply; returns the unmount disposer). */
export declare function mountAchievementToasts(): () => void;
