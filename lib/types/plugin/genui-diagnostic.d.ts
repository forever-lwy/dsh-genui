/**
 * GenUI 节点诊断共享逻辑。
 * @module @forever-lwy/dsh-genui/plugin/genui-diagnostic
 */
import { type GenuiProcessResult } from '../client/guard.ts';
/** 常见 JSON 语法错因列表，供校验工具与同回合围栏自修共享。 */
export declare const COMMON_CAUSES = "likely_causes=unbalanced_delimiters,unescaped_quote,trailing_comma,unterminated_string,unescaped_backslash,unescaped_newline,unescaped_control_char";
/** 为非法 JSON 正文生成稳定的括号计数与增删建议字段。 */
export declare function bracketDiagnostic(raw: string): string[];
/** Keep tool validation and same-turn correction instructions consistent (#488). */
export declare function trailingContentGuidance(tail: string): string[];
/**
 * 报告被丢弃的组件，并保留模型可以直接修正的字段信息。
 *
 * @param processed - 节点处理结果。
 * @param raw - 节点处理使用的原始值。
 * @returns 可嵌入调用方协议的诊断字段；没有节点被丢弃时返回 undefined。
 */
export declare function droppedNodeFailure(processed: GenuiProcessResult, raw: unknown): string[] | undefined;
/**
 * 报告在部分修复（partialRepairGenuiSpec）中被裁除的原生组件。
 *
 * 适用于 repair 阶段保留了节点（未产生 `repair dropped` 错误），但校验失败后
 * 被 `partialRepairGenuiSpec` 裁除的场景（如空数据 `chart`）。
 *
 * @param processed - 原始规格处理结果。
 * @param raw - 节点处理使用的原始值。
 * @param renderedNativeCount - 局部修复后实际保留的原生节点数。
 * @returns 可嵌入调用方协议的诊断字段；未发生原生节点裁除时返回 undefined。
 */
export declare function prunedNodeFailure(processed: GenuiProcessResult, raw: unknown, renderedNativeCount: number): string[] | undefined;
