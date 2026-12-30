import { type KeyboardEvent, type RefObject } from 'react';
export interface UseRovingTabIndexOptions {
    count: number;
    activeIndex: number;
    onSelect: (index: number) => void;
    orientation?: 'horizontal' | 'vertical' | 'both';
    loop?: boolean;
    getItemId?: (index: number) => string;
    focusItem?: (index: number) => void;
}
/**
 * 共享漫游焦点（Roving Tabindex）Hook。
 * 统一处理方向键、Home/End 键循环遍历与焦点同步，适用于 tablist 与原生图表数据项。
 */
export declare function useRovingTabIndex({ count, activeIndex, onSelect, orientation, loop, getItemId, focusItem, }: UseRovingTabIndexOptions): {
    safeIndex: number;
    getTabIndex: (index: number) => 0 | -1;
    onKeyDown: (event: KeyboardEvent<HTMLElement | SVGElement>) => void;
    moveTo: (next: number) => void;
};
export interface UseMenuKeyboardOptions {
    open: boolean;
    onClose: () => void;
    menuRef: RefObject<HTMLElement | null>;
    triggerRef: RefObject<HTMLElement | null>;
}
/**
 * 共享 WAI-ARIA Menu 键盘交互原语：
 * - 菜单打开时自动入焦首个可用菜单项
 * - 支持 ArrowDown / ArrowUp 循环遍历与 Home / End 跳转
 * - 支持 Escape 关闭并将焦点归还触发按钮
 */
export declare function useMenuKeyboard({ open, onClose, menuRef, triggerRef, }: UseMenuKeyboardOptions): {
    onMenuKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
    onTriggerKeyDown: (event: KeyboardEvent<HTMLElement>, onOpen: () => void) => void;
    closeAndRestoreFocus: () => void;
};
export interface UseViewportKeyboardOptions {
    onPanX?: (direction: -1 | 1) => void;
    onPanY?: (direction: -1 | 1) => void;
    onZoomIn?: () => void;
    onZoomOut?: () => void;
    onReset?: () => void;
    disabled?: boolean;
}
/**
 * 共享视口键盘导航 Hook：
 * 统一绑定方向键平移/旋转、`+`/`=` 放大、`-` 缩小、`0`/`Home` 重置，
 * 并阻止默认滚动避免误滚外层页面。
 */
export declare function useViewportKeyboard({ onPanX, onPanY, onZoomIn, onZoomOut, onReset, disabled, }: UseViewportKeyboardOptions): (event: KeyboardEvent<Element>) => void;
