import { type InlineStandaloneMediaOptions, type InlineStandaloneVisualOptions } from './media.ts';
import { type GenuiArtifactV1, type GenuiStandaloneAsset } from './types.ts';
import type { GenuiSpec } from '../spec.ts';
export declare function visualSettingsMeta(): string;
/** 转义 HTML 属性和标题中的文本。 */
export declare function escapeHtml(value: string): string;
/** 获取并缓存构建产物字节，失败时保留可识别的导出错误。 */
export declare function cachedBundle(name: string, code: GenuiStandaloneAsset | 'runtime'): Promise<Uint8Array>;
/** 创建仅存放 Base64 数据的非执行 payload 节点。 */
export declare function bundleElement(name: string, bytes: Uint8Array): string;
/**
 * 将媒体相对地址转换为导出页面所在站点的绝对地址。
 *
 * Walks the same writable media fields the inline step uses, so every media
 * kind (including `compare` panels and `entity-card` portraits, which the old
 * per-type visit skipped) resolves the same way.
 */
export declare function resolveMediaUrls(spec: GenuiSpec, baseURI: string): GenuiSpec;
/** 返回执行内嵌 bundle 的静态启动代码。 */
export declare function bootstrapSource(): string;
/** 序列化内联媒体表，避免文本里的 "<" 提前闭合 script 标签。 */
export declare function mediaPayload(media: ReadonlyMap<string, string> | undefined): string;
/** 使用已下载的运行文件生成完整的独立 HTML 文档。 */
export declare function createStandaloneHtmlDocument(artifact: GenuiArtifactV1, bundles: ReadonlyMap<string, Uint8Array>, baseURI?: string, media?: ReadonlyMap<string, string>, visuals?: ReadonlyMap<string, string>): string;
export interface BuildStandaloneHtmlOptions {
    media?: InlineStandaloneMediaOptions;
    visuals?: InlineStandaloneVisualOptions;
}
/**
 * 获取独立运行文件及规格实际使用的图形引擎，生成单文件 HTML。
 *
 * Same-origin images are read once and embedded as `data:` URLs so the
 * exported page shows them without the host process, a cookie, or a network
 * (issue #453). Anything unreadable keeps its absolute URL.
 */
export declare function buildStandaloneHtml(rawArtifact: GenuiArtifactV1, options?: BuildStandaloneHtmlOptions): Promise<string>;
