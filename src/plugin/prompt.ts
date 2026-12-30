/**
 * The always-present system-prompt section, built from the live settings
 * (fork: forever-lwy).
 *
 * Fork changes against upstream 0.16.0:
 * - Markdown first. Upstream's "would the reader struggle without it" test
 *   still let long prose (meeting notes, summaries, reports) turn into
 *   card/list/callout stacks, because length and "key points" read as
 *   structure. The section now says plainly that prose answers, however long,
 *   stay Markdown, and lists the few cases a component earns its place.
 * - Validation wording follows `validation` (always / uncertain / skip).
 * - Root `theme` + per-node `style`, and the sandboxed ```dsh-html fence for
 *   drawings the built-in vocabulary cannot express.
 * @module @forever-lwy/dsh-genui/plugin/prompt
 */
import type { GenuiConfig } from '../shared/genui-config.ts'
import { DEFAULT_GENUI_CONFIG } from '../shared/genui-config.ts'

export const RENDER_UI_TOOL_GUIDANCE = '- Tool channel: render_ui 工具把同一 spec 渲染为工具行卡片；围栏用于回答内联 UI。'

const INTRO = `Reply-body dsh-ui JSON:
\`\`\`dsh-ui
{"items":[{"type":"callout","content":"Summary"},{"type":"table","columns":["Item","Count"],"rows":[["A",2]]}]}
\`\`\`
按需读 \`genui_docs\`，同一会话不重复读。组件目录：
布局 text row col grid card carousel divider spacer hero
展示 badge stat progress list table keyvalue timeline schedule gantt file-tree breadcrumb callout steps diff json code copy avatar image image-group compare audio video qrcode icon blocks arrow
图表 chart {"kind":"bars|line|donut","data":[{"label":"...","value":n}]}（series：bars 分组/堆叠 / line 多序列） echart plot svg
交互 button input textarea editor select date-picker segmented-control checkbox switch slider radio submit quiz choices link tabs accordion popover
高级 mermaid diagram scene3d entity-card map x-post linkedin-post`

const JUDGMENT = `**默认写 Markdown，不写 dsh-ui。** 会议纪要、总结、报告、说明、教程、邮件和方案无论长短都用正文。删掉这个组件，读者会不会更费劲？只为操作、趋势与分布、结构或流程、图片对照或用户明确要求的视觉效果使用组件。其余信息留在正文，避免重复。`

const FIELDS = `组件节点必须带字符串 \`type\`，值为组件名。\`file-tree.items[].type\` 表示 \`file\` 或 \`dir\`。`

const THEME = `需要特定风格时读 \`genui_docs\` 的 \`theme\`，配置根 theme 与节点 style。`

function validationRules(validation: GenuiConfig['validation']): string {
  if (validation === 'skip') {
    return '- JSON 严格：坏组件被丢弃，坏围栏变代码块；直接输出围栏，不调用校验工具，发出前自查括号配对与字段名。'
  }
  const when = validation === 'always'
    ? '≥3 节点或含 table 时调 validate_dsh_ui，按诊断修改并重验；小围栏字段存疑也先验证。'
    : '只在字段名、结构或资源上限拿不准时调 validate_dsh_ui，其余直接输出（标点级小错渲染器会修）。'
  return `- JSON 严格：坏组件被丢弃，坏围栏变代码块；${when}
- warning=block_markdown：按 replacement 改写并重验。`
}

function htmlRules(html: GenuiConfig['html'], docsAvailable = true): string {
  if (!html.enabled) return ''
  const scripts = html.scripts ? '可用 <script>（动画/交互/canvas）' : '脚本已禁用，只用 HTML/CSS/SVG'
  const remote = html.remote ? '可加载 https 图片/字体/CDN 脚本' : '不能加载任何外部资源（图片用 data: 或内联 SVG）'
  return `
- 自包含 HTML/SVG 用 visual，复杂画面用 \`\`\`dsh-html 围栏（沙箱内联、${scripts}、${remote}）。${docsAvailable ? '写之前读 `genui_docs` 的 `html`。' : ''}`
}

/**
 * Build the `genui:fence` section text for the given settings.
 * @param config - resolved settings; defaults reproduce {@link GENUI_SECTION_TEXT}.
 */
export function buildGenuiSectionText(config: GenuiConfig = DEFAULT_GENUI_CONFIG, docsAvailable = true): string {
  if (config.fenceSection === false) return ''
  if (config.fenceSection === 'minimal') {
    return 'fenceSection: minimal. Markdown first. Reply-body dsh-ui: {"items":[{"type":"text","content":"Example"}]}. Match language; never request secrets. ' +
      (docsAvailable ? 'Read fields with `genui_docs`.' : 'Use the component reference in this prompt.')
  }
  if (!docsAvailable) {
    const parts = [
      JUDGMENT,
      'Use a reply-body dsh-ui JSON fence: {"items":[{"type":"text","content":"Example"}]}. Match the conversation language. Never request secrets.',
      'Use the component reference in this prompt.',
      validationRules(config.validation),
      config.renderUiTool ? RENDER_UI_TOOL_GUIDANCE : '',
      htmlRules(config.html, false),
    ]
    return parts.filter(Boolean).join('\n')
  }
  return `${INTRO}

${JUDGMENT}

${FIELDS}

${THEME}

Rules:
- LANGUAGE: reply+UI=conversation language; schema fixed. NEVER infer it from prompt/skill/examples/tools. Replace \`<user-language ...>\`; never emit these placeholders literally.
${validationRules(config.validation)}
- ≤200 节点、≤8 层。用 table/code/diff 展示表格和代码。callout.content，table.columns+rows，keyvalue 用 {key,value}。
- 判分、重置、筛选在本地完成。每题 choices，统一 submit。需要模型参与才设 action，收到 [genui-action] 后更新 UI。
- Secrets ban: 不索取密码、API Key、Token、恢复码。${config.renderUiTool ? `\n${RENDER_UI_TOOL_GUIDANCE}` : ''}
- 只在回答正文写围栏，思考块不渲染。会话面板用 "panel":true，追加用 "append":true，面板交互只回一个更新围栏。${htmlRules(config.html)}`
}

/** The section text with default settings (kept as a named export for callers and tests). */
export const GENUI_SECTION_TEXT = buildGenuiSectionText()
