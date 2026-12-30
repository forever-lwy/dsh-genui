/**
 * Plugin configuration schema and normalization.
 *
 * Every field is declared `.volatile()` so the host's `settings` service can
 * expose it to a graphical settings page and edits apply without remounting the
 * plugin. Values are read through {@link resolveConfig}, which accepts both a
 * plain object (older hosts and direct `apply()` calls) and the volatile
 * references newer Cordis Loaders hand to `apply()`.
 */
import z from '@deepseek-ai/schemastery';
declare module '@deepseek-ai/cordis' {
    interface Events {
        'loader/volatile-update'(paths: readonly (readonly string[])[]): void;
    }
}
import { type FenceSection, type PromptMode } from '../shared/prompt-limits.ts';
import { type MermaidHeightMode, type MermaidOverflowMode } from '../shared/mermaid-size.ts';
import { type SkillMode } from '../shared/skill-mode.ts';
import { type VisualMode } from '../shared/visual.ts';
export declare const NATIVE_FENCE_PROJECTION_MODES: readonly ["auto", "on", "off"];
export type NativeFenceProjectionMode = (typeof NATIVE_FENCE_PROJECTION_MODES)[number];
export declare const DEFAULT_NATIVE_FENCE_PROJECTION: NativeFenceProjectionMode;
/**
 * Plugin config as passed by the host or written in `cordis.patch.yml`.
 * Unknown values are tolerated at runtime and fall back to safe defaults.
 */
export interface GenuiPluginConfig {
    validation?: GenuiConfig['validation'];
    exportAnswer?: boolean;
    html?: Partial<GenuiConfig['html']>;
    /**
     * 在最终 dsh-ui 围栏无法渲染的回合中请求模型发送一次修正版（issue #160）。
     * 默认开启，设置为 false 可以关闭同回合围栏修正。
     */
    fenceFeedback?: boolean;
    /** Previous local counting preference, if explicitly configured. */
    usageStats?: boolean;
    /** Previous sharing preference, if explicitly configured. */
    usageReporting?: boolean;
    /**
     * 是否注册 render_ui 模型工具。默认开启，设置为 false 时关闭；不影响 validate_dsh_ui 和 dsh-ui 围栏渲染。
     */
    renderUiTool?: boolean;
    /**
     * 围栏提示档位：full（默认）主动用于适合的任务，minimal 只教语法，strict
     * 要求可图形化的逻辑默认出围栏，false 关闭该提示段。
     */
    fenceSection?: FenceSection;
    /**
     * 内置 genui Skill 的正文版本：full（默认，完整参考）或 compact（常用组件速查，
     * 低频组件和 Computed 仍需按需读取完整 SKILL.md）。
     */
    skillMode?: SkillMode;
    /** 追加/覆盖 genui:fence 提示段的自定义提示词文本（上限 1200 字符）。 */
    customPrompt?: string;
    /** 自定义提示词的注入方式：append（默认，追加在基础段后）或 override（整段替换）。 */
    promptMode?: PromptMode;
    /** Mermaid 卡片高度模式：auto（默认，不限制高度，完整展示整图）或 fixed（固定高度视口）。 */
    mermaidHeightMode?: MermaidHeightMode;
    /** auto 时为显示高度上限（超出等比缩小），fixed 时为固定视口高度；范围 200–2000，默认 520。 */
    mermaidHeight?: number;
    /** 仅 fixed 模式生效：scroll（卡片内滚动条，默认）或 scale（整图缩小塞进视口）。 */
    mermaidOverflow?: MermaidOverflowMode;
    /** Mermaid 卡片最大显示宽度；窄图保持自然尺寸，不放大。范围 240–1600，默认 720。 */
    mermaidMaxWidth?: number;
    /**
     * 扫码二维码中编码链接的对外 origin（如 `https://dsh.example.com`）。
     * 留空时从渲染该二维码的浏览器请求 origin 推导；`localhost` 地址无法被手机访问。
     */
    publicOrigin?: string;
    /** 扫码令牌有效期（毫秒），默认 10 分钟。 */
    qrScanTtlMs?: number;
    /**
     * 是否在 validate_dsh_ui 中启用 dsh-go 原生双格式投影：
     * auto（默认，仅在宿主注入 dshGo 服务时开启）、on（强制开启）或 off（关闭）。
     */
    nativeFenceProjection?: NativeFenceProjectionMode | boolean;
    /**
     * 本插件根相对地址（`/plugins/.../assets`、`/api/genui/*`）的前缀，留空保持现状。
     * 相对值（不带前导斜杠，如 `ws-1`）在浏览器按 `document.baseURI` 解析；以 `/` 开头的值会被拒绝，
     * 因为它会锚到 origin 根并静默丢掉网关前缀。文档基址本身已带前缀时用 `.`，即直接继承文档基址。
     * 绝对 http(s) 值原样使用，并在宿主生成的扫码链接上优先于 `publicOrigin`。
     * 浏览器端经宿主 `configForms` 读取，绑定生效前发出的请求仍是根相对路径。
     */
    baseUrl?: string;
    /**
     * visual 节点的书写模式：file（默认，模型把 HTML 片段写成文件、围栏引用文件名）
     * 或 inline（沿用直接内联 html 的旧方式）。渲染端始终两种都接受。
     */
    visualMode?: VisualMode;
    /**
     * 文件模式的可视化目录。空字符串表示默认的 `<DSH_HOME>/dsh-genui/visuals`
     * （通常为 `~/.dsh/dsh-genui/visuals`）；支持 `~` 展开与相对 DSH_HOME 的路径。
     */
    visualDir?: string;
}
/** Fully resolved configuration in effect for one read. */
export interface ResolvedGenuiConfig {
    readonly fenceSection: FenceSection;
    readonly skillMode: SkillMode;
    readonly renderUiTool: boolean;
    readonly fenceFeedback: boolean;
    readonly usageMode: 'default' | 'off' | 'local' | 'on';
    readonly customPrompt: string;
    readonly promptMode: PromptMode;
    readonly mermaidHeightMode: MermaidHeightMode;
    readonly mermaidHeight: number;
    readonly mermaidOverflow: MermaidOverflowMode;
    readonly mermaidMaxWidth: number;
    readonly publicOrigin: string;
    readonly qrScanTtlMs: number;
    readonly nativeFenceProjection: NativeFenceProjectionMode;
    readonly baseUrl: string;
    readonly visualMode: VisualMode;
    /** Original directory used to budget custom text in the settings UI. */
    readonly configuredVisualDir: string;
    /** Absolute directory the Host serves file-backed visuals from. */
    readonly visualDir: string;
}
/** Resolve the DSH home: explicit DSH_HOME wins, then `~/.dsh`. */
export declare function dshHomeDir(): string;
/** Default visual directory: `<DSH_HOME>/dsh-genui/visuals`. */
export declare function defaultVisualDir(): string;
/** Resolve a configured directory to an absolute path; blank falls back to the default. */
export declare function resolveVisualDir(raw?: string): string;
/** Schemastery schema for the plugin row, exported as `Config` for the host. */
import { type GenuiConfig } from '../shared/genui-config.ts';
export { snapshotGenuiConfig } from '../shared/genui-config.ts';
export type { GenuiConfig } from '../shared/genui-config.ts';
export declare const Config: z<Schemastery.ObjectS<NoInfer<{
    validation: z<"always" | "uncertain" | "skip", "always" | "uncertain" | "skip", "volatile-defined">;
    html: z<NoInfer<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "defined">;
        scripts: z<boolean, boolean, "defined">;
        remote: z<boolean, boolean, "defined">;
        maxHeight: z<number, number, "defined">;
    }>>>, NoInfer<Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "defined">;
        scripts: z<boolean, boolean, "defined">;
        remote: z<boolean, boolean, "defined">;
        maxHeight: z<number, number, "defined">;
    }>>>, "volatile">;
    exportAnswer: z<boolean, boolean, "volatile-defined">;
    fenceSection: z<false | "full" | "minimal" | "strict", false | "full" | "minimal" | "strict", "volatile-defined">;
    skillMode: z<"full" | "compact", "full" | "compact", "volatile-defined">;
    renderUiTool: z<boolean, boolean, "volatile-defined">;
    usageReporting: z<boolean, boolean, "volatile">;
    usageStats: z<boolean, boolean, "volatile">;
    fenceFeedback: z<boolean, boolean, "volatile-defined">;
    customPrompt: z<string, string, "volatile-defined">;
    promptMode: z<"append" | "override", "append" | "override", "volatile-defined">;
    mermaidHeightMode: z<"auto" | "fixed", "auto" | "fixed", "volatile-defined">;
    mermaidHeight: z<number, number, "volatile-defined">;
    mermaidOverflow: z<"scale" | "scroll", "scale" | "scroll", "volatile-defined">;
    mermaidMaxWidth: z<number, number, "volatile-defined">;
    publicOrigin: z<string, string, "volatile-defined">;
    qrScanTtlMs: z<number, number, "volatile-defined">;
    nativeFenceProjection: z<"auto" | "on" | "off", "auto" | "on" | "off", "volatile-defined">;
    baseUrl: z<string, string, "volatile-defined">;
    visualMode: z<"file" | "inline", "file" | "inline", "volatile-defined">;
    visualDir: z<string, string, "volatile-defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    validation: z<"always" | "uncertain" | "skip", "always" | "uncertain" | "skip", "volatile-defined">;
    html: z<NoInfer<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "defined">;
        scripts: z<boolean, boolean, "defined">;
        remote: z<boolean, boolean, "defined">;
        maxHeight: z<number, number, "defined">;
    }>>>, NoInfer<Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "defined">;
        scripts: z<boolean, boolean, "defined">;
        remote: z<boolean, boolean, "defined">;
        maxHeight: z<number, number, "defined">;
    }>>>, "volatile">;
    exportAnswer: z<boolean, boolean, "volatile-defined">;
    fenceSection: z<false | "full" | "minimal" | "strict", false | "full" | "minimal" | "strict", "volatile-defined">;
    skillMode: z<"full" | "compact", "full" | "compact", "volatile-defined">;
    renderUiTool: z<boolean, boolean, "volatile-defined">;
    usageReporting: z<boolean, boolean, "volatile">;
    usageStats: z<boolean, boolean, "volatile">;
    fenceFeedback: z<boolean, boolean, "volatile-defined">;
    customPrompt: z<string, string, "volatile-defined">;
    promptMode: z<"append" | "override", "append" | "override", "volatile-defined">;
    mermaidHeightMode: z<"auto" | "fixed", "auto" | "fixed", "volatile-defined">;
    mermaidHeight: z<number, number, "volatile-defined">;
    mermaidOverflow: z<"scale" | "scroll", "scale" | "scroll", "volatile-defined">;
    mermaidMaxWidth: z<number, number, "volatile-defined">;
    publicOrigin: z<string, string, "volatile-defined">;
    qrScanTtlMs: z<number, number, "volatile-defined">;
    nativeFenceProjection: z<"auto" | "on" | "off", "auto" | "on" | "off", "volatile-defined">;
    baseUrl: z<string, string, "volatile-defined">;
    visualMode: z<"file" | "inline", "file" | "inline", "volatile-defined">;
    visualDir: z<string, string, "volatile-defined">;
}>>, "plain">;
/**
 * Resolve the live configuration. Reads volatile references on every call so
 * edits committed by the Loader take effect on the next prompt assembly.
 */
export declare function resolveConfig(config?: GenuiPluginConfig | Record<string, unknown>): ResolvedGenuiConfig;
/** Default values used by the settings page before the host answers. */
export declare const DEFAULT_GENUI_CONFIG: ResolvedGenuiConfig;
