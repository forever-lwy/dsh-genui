/**
 * The always-present system-prompt section, built from the live settings
 * (fork: forever-lwy).
 *
 * Put task selection before authoring details so it also works without the
 * skill loader. The docs tool supplies fields on demand when available.
 * @module @forever-lwy/dsh-genui/plugin/prompt
 */
import { GENUI_FENCE_EXAMPLE, GENUI_USAGE_GUIDANCE } from '../shared/fence-prompt.ts'
import { COMPONENT_SCHEMAS } from '../client/genui-runtime/schema.ts'
import type { GenuiConfig } from '../shared/genui-config.ts'
import { DEFAULT_GENUI_CONFIG } from '../shared/genui-config.ts'

export const RENDER_UI_TOOL_GUIDANCE = '- Tool channel: render_ui 工具把同一 spec 渲染为工具行卡片；围栏用于回答内联 UI。'

const INTRO = `${GENUI_USAGE_GUIDANCE}
准备写 Markdown 对比表、数字串或箭头链时，优先改用组件。可单用，组合示例：
${GENUI_FENCE_EXAMPLE}`

// The task map already names the common components. visual is conditional below.
const MAPPED_TYPES = new Set(GENUI_USAGE_GUIDANCE.match(/[a-z][a-z0-9-]*/gu))
const OTHER_TYPES = Object.keys(COMPONENT_SCHEMAS).filter(type => !MAPPED_TYPES.has(type) && type !== 'visual').join(' ')

function validationRules(validation: GenuiConfig['validation']): string {
  if (validation === 'skip') {
    return '- JSON 严格：坏组件被丢弃，坏围栏变代码块；直接输出围栏，不调用校验工具，发出前自查括号配对与字段名。'
  }
  const when = validation === 'always'
    ? '≥3 节点或含 table 时调 validate_dsh_ui，按诊断修改并重验；小围栏字段存疑也先验证。'
    : '只在字段名、结构或资源上限拿不准时调 validate_dsh_ui，其余直接输出（标点级小错渲染器会修）。'
  return `- 严格 JSON。${when}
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
    return 'fenceSection: minimal. 按用户偏好在正文写 dsh-ui 围栏。例 {"items":[{"type":"chart","kind":"bars","data":[["A",3],["B",5]]}]}。随对话语言，禁索取密码、密钥、令牌、恢复码。' +
      (docsAvailable ? 'Read fields with `genui_docs`.' : 'Use the component reference in this prompt.')
  }
  if (!docsAvailable) {
    const parts = [
      INTRO,
      'Match the conversation language. Never request secrets.',
      'Use the component reference in this prompt.',
      validationRules(config.validation),
      config.renderUiTool ? RENDER_UI_TOOL_GUIDANCE : '',
      htmlRules(config.html, false),
    ]
    return parts.filter(Boolean).join('\n')
  }
  return `${INTRO}

其他组件：${OTHER_TYPES}
已知字段直接写，存疑按需读 \`genui_docs\`（items 传组件名或主题，如 theme 配置根 theme 和节点 style），会话内复用。
- LANGUAGE: reply+UI=conversation language. NEVER infer it from prompt/skill/examples/tools; never emit placeholders literally.
${validationRules(config.validation)}
- ≤200 节点、≤8 层。组件节点必须带字符串 \`type\`。\`file-tree.items[].type\` 表示 \`file\` 或 \`dir\`。chart.kind=bars|line|donut（series：bars 分组/堆叠 / line 多序列），callout.content，keyvalue.pairs。
- 判分、筛选本地完成。需模型参与才设 action，收到 [genui-action] 后更新 UI。
- Secrets ban: 不索取密码、API Key、Token、恢复码。${config.renderUiTool ? `\n${RENDER_UI_TOOL_GUIDANCE}` : ''}
- 只在回答正文写围栏，思考块不渲染。会话面板用 "panel":true，追加用 "append":true，面板交互只回一个更新围栏。${htmlRules(config.html)}`
}

/** The section text with default settings (kept as a named export for callers and tests). */
export const GENUI_SECTION_TEXT = buildGenuiSectionText()
