/**
 * GenUI plugin: teaches the model the ```dsh-ui fence syntax for emitting
 * declarative UI components inline in its reply. The browser half renders the
 * fence through GenuiBlock (ui-primitives); this host half only tells the
 * model the language exists, so a session without the plugin simply never
 * emits fences and nothing changes.
 *
 * The section uses the host's centrally allocated structured-output placement.
 * @module @forever-lwy/dsh-genui
 */
import { Context } from '@deepseek-ai/cordis';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { GENUI_MINIMAL_SECTION_TEXT, GENUI_QUICK_REFERENCE, GENUI_REFERENCE_RULES, GENUI_STRICT_SECTION_TEXT, LOAD_GENUI_SKILL, RENDER_UI_TOOL_GUIDANCE } from '../shared/fence-prompt.ts';
import { Config, type GenuiPluginConfig } from './config.ts';
export { GENUI_SECTION_TEXT, buildGenuiSectionText } from './prompt.ts';
export { Config, GENUI_MINIMAL_SECTION_TEXT, GENUI_QUICK_REFERENCE, GENUI_REFERENCE_RULES, GENUI_STRICT_SECTION_TEXT, LOAD_GENUI_SKILL, RENDER_UI_TOOL_GUIDANCE, };
export type { GenuiPluginConfig, ResolvedGenuiConfig } from './config.ts';
/** Strong validator for one asset: its content hash (assets are built output and fixed per release). */
export declare function assetEtag(body: Uint8Array): string;
/** Whether an `If-None-Match` header already names `etag` (comma list, `*`, or weak `W/` forms). */
export declare function etagMatches(header: string | string[] | undefined, etag: string): boolean;
/** The handler itself (registered via the optional webServer probe). */
export declare function serveGenuiAsset(req: IncomingMessage, res: ServerResponse, assetDirectory?: string): Promise<void>;
export { ensureVisualDir } from './visual-file-store.ts';
/**
 * Serve one flat `.html`/`.htm` fragment from the configured visual directory.
 * The route exists so file-backed visuals can be read by the browser renderer;
 * every request resolves the live directory, so changing `visualDir` in the
 * settings page takes effect without restarting the Host.
 */
export declare function serveGenuiVisual(req: IncomingMessage, res: ServerResponse, directory: string): Promise<void>;
/**
 * Register the GenUI output-language section and the render_ui tool.
 * @param ctx - cordis context.
 */
export declare const name = "@changfenhuang/dsh-genui";
export declare const inject: string[];
interface ComponentReferenceSection {
    heading: string;
    parts: readonly string[];
}
/** 从缓存的组件参考章节中筛选用户 Skill 缺失的字段与结构说明。 */
export declare function componentReference(input: string | readonly ComponentReferenceSection[], loadedSkill?: string): string;
/** 注册 GenUI 围栏提示词、工具及可选宿主能力。 */
export declare function apply(ctx: Context, config?: GenuiPluginConfig): void;
