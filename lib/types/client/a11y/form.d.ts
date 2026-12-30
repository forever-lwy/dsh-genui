export interface UseAccessibleFieldOptions {
    label?: string | undefined;
    placeholder?: string | undefined;
    name?: string | undefined;
    fallbackLabel: string;
    hasError?: boolean;
}
export interface AccessibleFieldBindings {
    inputId: string;
    errorId: string;
    /** 仅在缺少可见 label 时提供回退 aria-label，避免覆盖可见标签。 */
    ariaLabel: string | undefined;
    ariaInvalid: true | undefined;
    ariaDescribedBy: string | undefined;
}
/**
 * 统一表单控件无障碍字段绑定辅助层：
 * - 生成稳定的 inputId 与 errorId
 * - 当可见 label 缺失时按 placeholder → name → 本地化默认名回退 aria-label
 * - 校验出错时统一绑定 aria-invalid="true" 与 aria-describedby
 */
export declare function useAccessibleField({ label, placeholder, name, fallbackLabel, hasError, }: UseAccessibleFieldOptions): AccessibleFieldBindings;
