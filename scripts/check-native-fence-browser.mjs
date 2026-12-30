/** Real 0.4.0-rc.2 HOC dispatch and Chromium; no running DSH or provider credentials. */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const renderer = require.resolve('@deepseek-ai/dsh-client-ui-renderer/package.json').replace(/package\.json$/, 'lib/client.js')
const { chromium } = await import('../.e2e-artifacts/pw/node_modules/playwright-core/index.mjs')
const out = resolve(root, '.e2e-artifacts/native-fence')
await mkdir(out, { recursive: true })
const server = await createServer({ root, configFile: false,
  plugins: [{ name: 'published-host-renderer', configureServer(instance) {
    instance.middlewares.use('/__standalone-runtime.js', async (_request, response) => {
      response.setHeader('content-type', 'application/octet-stream')
      response.end(await readFile(resolve(root, 'lib/assets/standalone-runtime.js')))
    })
    instance.middlewares.use('/__host-primitives.js', async (_request, response) => {
      response.setHeader('content-type', 'application/javascript')
      response.end(await readFile(require.resolve('@deepseek-ai/dsh-client-ui-primitives/client')))
    })
    instance.middlewares.use('/__host-slots.js', async (_request, response) => {
      response.setHeader('content-type', 'application/javascript')
      response.end(await readFile(require.resolve('@deepseek-ai/dsh-client-ui-slots/client')))
    })
    instance.middlewares.use('/__host-renderer.js', async (_request, response) => {
      response.setHeader('content-type', 'application/javascript'); response.end(await readFile(renderer))
    })
  } }],
  resolve: { alias: { '@deepseek-ai/dsh-client-ui-primitives': resolve(root, 'tests/browser/host-primitives.ts') }, dedupe: ['react', 'react-dom'] },
  optimizeDeps: { entries: ['tests/browser/native-fence.html'] },
  server: { host: '127.0.0.1', port: 0, watch: { ignored: ['**/.e2e-artifacts/**'] } },
})
let browser
try {
  await server.listen()
  const address = server.httpServer.address()
  assert.ok(address && typeof address !== 'string')
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('pageerror', error => console.error(error.message))
  await page.goto(`http://127.0.0.1:${address.port}/tests/browser/native-fence.html`)
  await page.getByRole('textbox').waitFor()
  await page.getByRole('textbox').fill('Keep this while streaming')
  await page.evaluate(() => window.fixture.set({ streaming: false }))
  assert.equal(await page.getByRole('textbox').inputValue(), 'Keep this while streaming')
  await page.getByRole('button', { name: 'Send', exact: true }).click()
  const action = await page.evaluate(() => window.fixture.actions[0])
  assert.equal(action[0], 'browser-session')
  assert.equal(action[1], 'continue')
  assert.equal(action[2].fields.choice, 'Keep this while streaming')
  await page.screenshot({ path: resolve(out, 'native-form.png'), fullPage: true })
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate(() => window.fixture.set({ code: JSON.stringify({ items: [
    { type: 'copy', text: 'Synthetic copy fixture', label: 'Copy sample' },
  ] }) }))
  const copy = page.getByRole('button', { name: 'Copy sample', exact: true })
  await copy.click()
  await page.locator('[data-genui] [role="status"]:not(:empty)').waitFor({ state: 'attached' })
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'Synthetic copy fixture')
  await copy.waitFor()
  await copy.click()
  await page.locator('[data-genui] [role="status"]:not(:empty)').waitFor({ state: 'attached' })
  const preserved = 'The explanation after JSON must remain visible. <script>window.tailExecuted=true</script>'
  await page.evaluate(suffix => window.fixture.set({ lang: 'dsh-ui', streaming: true,
    code: JSON.stringify({ items: [{ type: 'text', content: 'Prefix before explanation' }] }) + '\n' + suffix }), preserved)
  await page.locator('[data-genui]').waitFor()
  await page.evaluate(() => window.fixture.set({ streaming: false }))
  await page.getByRole('alert').waitFor()
  assert.ok((await page.locator('[data-code-block-content]').textContent()).includes(preserved))
  assert.equal(await page.evaluate(() => window.tailExecuted), undefined)
  await page.screenshot({ path: resolve(out, 'preserved-tail.png'), fullPage: true })
  await page.evaluate(() => window.fixture.set({ code: JSON.stringify({ items: [
    { type: 'image', src: '/assets/genui-logo.svg', alt: 'Image zoom acceptance', caption: 'Keep this caption' },
  ] }) }))
  const imageButton = page.locator('button[aria-haspopup="dialog"]')
  await imageButton.click()
  await page.getByRole('dialog').waitFor({ state: 'visible' })
  assert.ok((await page.getByRole('dialog').textContent()).includes('Keep this caption'))
  await page.screenshot({ path: resolve(out, 'image-dialog.png'), fullPage: true })
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'hidden' })
  assert.equal(await imageButton.evaluate(element => document.activeElement === element), true)
  await page.setViewportSize({ width: 390, height: 844 })
  assert.equal(await imageButton.isVisible(), true)
  await page.screenshot({ path: resolve(out, 'image-mobile.png'), fullPage: true })
  await page.setViewportSize({ width: 1100, height: 900 })
  await page.evaluate(() => window.fixture.set({ code: JSON.stringify({ items: [
    { type: 'x-post', author: { name: 'Draft author' }, posts: [{ text: 'X preview from a native fence' }] },
    { type: 'linkedin-post', author: { name: 'Draft author' }, text: 'LinkedIn preview from a native fence' },
  ] }) }))
  await page.getByText('X preview from a native fence', { exact: true }).waitFor()
  await page.getByText('LinkedIn preview from a native fence', { exact: true }).waitFor()
  await page.screenshot({ path: resolve(out, 'social-previews.png'), fullPage: true })
  const scheduleSpec = { items: [
    { type: 'schedule', title: 'Workshop day', axis: { start: '08:00', end: '12:00' },
      rows: [{ group: 'Monday', items: [{ label: 'Design lab', start: '09:00', end: '10:00' }] }] },
    { type: 'gantt', title: 'Delivery plan', rows: [{ label: 'Review', start: '2026-12-10', end: '2026-12-11', progress: 50 }] },
    { type: 'visual', title: 'Ticket', html: `<button onclick="this.textContent='Reserved'">Reserve</button>` },
  ] }
  await page.evaluate(spec => window.fixture.set({ code: JSON.stringify(spec) }), scheduleSpec)
  await page.locator('[data-genui-schedule]').getByText('Design lab', { exact: true }).waitFor()
  await page.locator('[data-genui-gantt]').getByText('Review', { exact: true }).first().waitFor()
  const ticket = target => target.frameLocator('[data-genui-visual] > iframe').frameLocator('iframe').getByRole('button')
  await ticket(page).click()
  assert.equal(await ticket(page).textContent(), 'Reserved')
  await page.screenshot({ path: resolve(out, 'schedule-and-visual.png'), fullPage: true })
  await page.evaluate(() => window.fixture.setClientConfig({ html: { scripts: false } }))
  await page.frameLocator('[data-genui-visual] > iframe').frameLocator('iframe').getByRole('button', { name: 'Reserve', exact: true }).waitFor()
  await ticket(page).click()
  assert.equal(await ticket(page).textContent(), 'Reserve')
  const exported = await page.evaluate(async spec => {
    const { createGenuiArtifact } = await import('/src/client/artifact/create.ts')
    const { createStandaloneHtmlDocument } = await import('/src/client/artifact/html.ts')
    const runtime = new Uint8Array(await (await fetch('/__standalone-runtime.js')).arrayBuffer())
    return createStandaloneHtmlDocument(createGenuiArtifact(spec), new Map([['standalone-runtime.js', runtime]]))
  }, scheduleSpec)
  const offline = await browser.newPage()
  try {
    await offline.setContent(exported)
    await ticket(offline).click()
    assert.equal(await ticket(offline).textContent(), 'Reserve')
  } finally { await offline.close() }
  await page.evaluate(() => window.fixture.setClientConfig({ html: { enabled: false } }))
  await page.locator('[data-genui-visual] > iframe').waitFor({ state: 'detached' })
  await page.evaluate(() => window.fixture.setClientConfig({}))
  await page.evaluate(() => window.fixture.set({ lang: 'json' }))
  await page.locator('[data-code-block-content]').waitFor()
  assert.equal(await page.locator('[data-genui]').count(), 0)
  await page.evaluate(() => window.fixture.set({ lang: 'dsh-ui', code: 'not a GenUI document' }))
  await page.getByRole('alert').waitFor()
  assert.ok(await page.locator('[data-code-block-content]').isVisible())
  await page.evaluate(() => window.fixture.set({ code: JSON.stringify({ panel: true, items: [{ type: 'text', content: 'Panel from native slot' }] }) }))
  await page.waitForFunction(() => window.fixture.panel()?.items?.length === 1)
  await page.evaluate(() => window.fixture.set({ lang: 'svg', code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><circle cx="50" cy="30" r="20" fill="teal"/></svg>' }))
  await page.locator('[data-genui-svg-fence]').waitFor()
  await page.evaluate(() => window.fixture.set({ lang: 'dsh-html', code: '<h2>Native HTML</h2>' }))
  await page.locator('[data-genui-html] iframe').waitFor()
  await page.evaluate(() => window.fixture.unload())
  await page.locator('[data-code-block-content]').waitFor()
  assert.equal(await page.locator('[data-genui-html]').count(), 0)
  await page.evaluate(() => window.fixture.showSettings())
  const fenceModes = page.locator('input[name$="-fence-section"]')
  await fenceModes.last().check()
  await page.locator('[data-action="save"]').click()
  assert.deepEqual(await page.evaluate(() => window.fixture.settingsWrites), [{ op: 'set', path: ['fenceSection'], value: false }])
  assert.deepEqual(errors, [])
  await writeFile(resolve(out, 'results.json'), JSON.stringify({ host: '0.2.2-0.4.0-rc.2', passed: [
    'real host HOC dispatch', 'streaming input retention', 'session action routing', 'ordinary JSON fallback',
    'invalid fence diagnostic', 'settled panel publication', 'SVG', 'HTML iframe', 'plugin unload', 'settled tail preservation', 'image dialog and focus return', 'mobile image visibility', 'X and LinkedIn previews', 'save disabled fence mode', 'schedule and Gantt layout', 'local visual interactions',
    'disabled drawing scripts', 'offline visual permissions', 'disabled drawings', 'copy feedback and unmount',
  ] }, null, 2) + '\n')
  console.log('PASS: 20 native fence and settings checks in Chromium with the published DSH 0.4.0-rc.2 renderer')
} finally { await browser?.close(); await server.close() }
