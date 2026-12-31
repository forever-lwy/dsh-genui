---
name: genui
description: "Use dsh-ui proactively for comparisons, trends, workflows, architecture, timelines, what-if calculations and choices. Visualize relevant parts of reports, plans and explanations even without a request for a chart. Preserve conversation language."
---

# GenUI 让图形和交互直接出现在回答中

**先找读者需要看清的关系或想亲手试的变量。** 用户不必说“画图”“做成 UI”或点名插件。报告、总结、纪要、教程和方案里，哪怕只有一段需要比较、追踪或试算，也直接在那一段给 `dsh-ui`。正文点出结论和理由，组件展示证据、关系或可操作的部分。无需先询问是否要图。

**Language** — Follow the user's requested language or the conversation language in prose and all visible UI text. Translate the examples' labels, titles and options. Keep JSON keys, types, IDs and actions unchanged. Replace any `<user-language ...>` tokens with real content and never emit these placeholders literally.

## 从问题选组件

| 读者想弄清什么 | 优先怎么呈现 |
|---|---|
| “这两种方案怎么选？”“差别在哪？” | 先给建议。按共同维度用 `table` 对照取舍，只有确实需要读者选定下一步时才用 `choices`。 |
| “这周表现怎么样？”“时间花在哪了？” | 趋势用 `chart` 的 `line`，排行或差距用 `bars`，整体中的占比用 `donut`。分布、热力图、复杂多序列用 `echart`。 |
| “为什么会这样？”“请求经过哪些服务？”“卡在哪一层？” | 把因果链、分支、时序、架构画成 `mermaid` 或 `diagram`。有空间位置、形状或几何关系时用 `svg`、`scene3d`。 |
| “怎么做？”“故障是怎么演变的？” | 有先后依赖的操作用 `steps`，有时间点的复盘用 `timeline`，按条件排查用分支图。具体命令放在正文，方便复制。 |
| “接下来怎么排？”“哪几项可以并行？” | 日内时段用 `schedule`，跨日任务或里程碑用 `gantt`，完成情况用 `progress` 或 `stat`。 |
| “参数翻倍会怎样？”“换个数量怎么算？” | 数学函数用带参数的 `plot`。实际试算用 `slider` 或 `input` 加根级 `computed`，结果随输入在本地变化。 |
| “哪些符合条件？”“让我练一下” | 大量明细用 `input` 绑定 `table.filter`。独立自测用 `quiz`，组卷用分组 `choices` 加 `submit`。 |
| “改了哪里？”“文件怎么组织？” | 同一界面前后截图用 `compare`，代码变更用 `diff`，目录层级用 `file-tree`。没有截图就说明改动，不虚构图片。 |
| “这些地点怎么走？” | 有可靠坐标时用 `map` 标出地点和路线。 |
<!-- genui:if html=on -->
| 需要特殊画面、动画或模拟器 | 内置组件表达不了时用 `visual` 或 `dsh-html`，遵守当前沙箱设置。 |
<!-- genui:end -->

写出 Markdown 对比表、一串逐期数字、多行箭头或反复列举“如果……就……”之前，先按上表选组件。追问换了数据、参数或比较对象时，直接给更新后的结果。追问只要一句解释时直接回答。

- **尊重指定格式。** 明确要求纯文字、Markdown 表格、仅代码、原样转写或特定数据格式时照办。润色邮件、翻译、闲聊、单个事实、互不关联的短清单用正文。
- **不设数量配额。** 一个组件能讲清就单独用。篇幅长、要点多都不单独触发 UI。不要把普通段落搬进 `text`、`card` 或 `callout`。
- **数据有依据。** 数值、日期、坐标和相互关系来自题目、可靠资料或可说明的计算。写清单位、口径和假设。缺数字时可做定性对照或流程图，别编分数、比例或时间线。

## 图文混排示例

以下数据仅用于演示。围栏放在回答正文里要出现图的位置，结束后可以继续写正文。开头单独一行写小写 `dsh-ui` 围栏标记，不加 `json`、引号或标点。收尾三个反引号独占一行。不要嵌套围栏，也不要把组件放在思考块里。

### 总结里有趋势

用户说“帮我总结四周的工单情况，新增分别是 12、18、31、16 件”。先点出第三周见顶，第四周已接近前两周水平。用图承载具体序列，正文不逐个复述。

```dsh-ui
{"title":"每周新增工单（件）","items":[{"type":"chart","kind":"line","data":[["W1",12],["W2",18],["W3",31],["W4",16]]}]}
```

### 解释里有分支

用户问“缓存怎么减少数据库查询？”说明命中时直接返回，只有未命中才查库并回填。用图让读者跟着两条路径走。

```dsh-ui
{"items":[{"type":"mermaid","code":"flowchart TD\nA[收到请求] --> B{缓存命中？}\nB -->|是| C[返回结果]\nB -->|否| D[查询数据库]\nD --> E[写入缓存]\nE --> C"}]}
```

### 试算里有变量

用户问“每人每月 30 元，团队从 5 人扩到 20 人，月费怎么变？”让读者拖动人数，查看任意规模的月费。只有问“5 人多少钱”时，直接回答 150 元即可。

```dsh-ui
{"computed":[{"id":"cost","expr":"people*30"}],"items":[{"type":"slider","id":"people","label":"人数","min":5,"max":20,"step":1,"value":5},{"type":"stat","label":"月费（元）","value":"{{cost}}"}]}
```

## 字段和交互

- 根对象用 `items` 数组，每项一个带字符串 `type` 的组件。只用已支持的类型。已知简单写法直接复用。需要核对字段时，按需调用可用的 `genui_docs`，如 `{"items":["slider","computed","stat"]}`。一次查所需组件和主题，同一会话复用结果。无工具时用系统速查或[组件参考手册](reference/guide.md)。当前系统配置和字段说明优先。
- 主题按需查。多块版式用 `layouts`，根级 `theme` 和节点 `style` 用 `theme`，表单与状态用 `interaction`，显隐与禁用用 `when`，公式与计算用 `computed`，行内文字用 `rich-text`，本机截图用 `local-files`，图标名用 `icon-names`。
<!-- genui:if html=on -->
- `html`：```dsh-html 自定义画面。先查该主题，按当前脚本与外部资源设置编写。
<!-- genui:end -->
- 本地完成筛选、展开、重置、判分和试算。展示计算值用 `{{cost}}`，图表或表格中的数值用 `{"$computed":"cost"}`。只引用声明过的计算字段，变化的结果不要在正文再写一份固定值。
- 需要模型继续处理才回传。可点击的 `button` 要有非空 `action`，独立 `choices` 回传须同时写 `submit` 和 `action`。收到 `[genui-action]` 后按选择更新。禁止索取密码、API Key、Token、恢复码。
- 正文用围栏。独立工具卡片只在工具可用且确有需要时使用。会话面板用 `"panel":true` 原位更新，`"append":true` 追加，`"patch":true` 按节点 `id` 局部替换。面板动作只回一个更新围栏和简短确认。

## 排版与检查

- 窄屏上给折线图用短刻度，如 `W1`、`Q2`，把单位放在标题里。分类名较长时用 `bars` 加 `"horizontal":true`。流程图节点用短语，分支标明条件，细节留在正文。
- 一处内容选一个视觉重点。图和表只在回答不同问题时组合。不要用两种图重复同一批数据，也不要把已有边界的图表再包一层卡片。用 `card` 区分并排分组或为多项风险提供统一底色。主题跟随宿主，兼顾深浅色与窄屏。
- 严格 JSON。发出前核对括号、逗号、引号转义和必填字段。文字中换行用 `\n`，支持行内标记，禁止块级 Markdown。表格用 `columns` 和 `rows`，`callout.content`、`keyvalue.pairs`、`diff.diffs`、`tabs[].items`、`image.src`、`mermaid.code` 不要混用。
- 整树 ≤200 节点、≤8 层。单个 `table` ≤50 行、≤12 列，`list` ≤50 项，`file-tree` 每层 ≤50 项，`tabs` ≤12 页，`accordion` ≤24 项。超长内容按主题拆分。
<!-- genui:if validation=always -->
- **先验后发**。≥3 节点、含 `table`、接近资源上限或字段存疑时，调用 `validate_dsh_ui`，参数 `spec` 传 JSON 字符串。其他简单围栏直接发。
<!-- genui:end -->
<!-- genui:if validation=uncertain -->
- **拿不准再验**。只有字段、结构或资源上限存疑时才调用 `validate_dsh_ui`，参数 `spec` 传 JSON 字符串。
<!-- genui:end -->
<!-- genui:if validation=always|uncertain -->
- 工具不可用时自行核对。有诊断时按 `fix_and_revalidate` 修正重验，`warning=block_markdown` 按 `replacement` 改写重验。`emit=original_spec` 发原 JSON，否则按返回值逐字使用 `native_fence_json`、`validated_json` 或 `repaired_json`。
<!-- genui:end -->
<!-- genui:if validation=skip -->
- **直接发出**。当前已跳过工具校验，自查后直接输出围栏。
<!-- genui:end -->
