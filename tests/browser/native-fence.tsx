/** Real 0.4.0-rc.2 Slot renderer and primitives; synthetic messages, no model calls. */
import * as React from 'react'
import * as jsxRuntime from 'react/jsx-runtime'
import * as ReactDOM from 'react-dom'
import * as ReactDOMClient from 'react-dom/client'
import * as cordis from '@deepseek-ai/cordis'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import * as store from '@deepseek-ai/dsh-client-store'
import { FenceCodeBlock } from '@deepseek-ai/dsh-client-ui-primitives'
import { installNativeFenceRenderer } from '../../src/client/native-fence.tsx'
import { GenuiSettings, type PathOp } from '../../src/client/settings.tsx'
import { setClientConfig } from '../../src/client/client-config.ts'
import { getPanelSpec } from '../../src/client/panel-store.ts'
import { STANDALONE_THEME_CSS } from '../../src/client/artifact/standalone-theme.ts'
import { codeBlockLabels } from '../../src/client/primitive-labels.ts'

const style = document.createElement('style')
style.textContent = STANDALONE_THEME_CSS + 'body{font:15px system-ui;max-width:760px;margin:24px auto;padding:16px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}[data-chat-flow-kind]{padding:18px;border:1px solid #8884;margin:12px 0;border-radius:12px}pre{white-space:pre-wrap}'
document.head.append(style)
const modules = { react: React, 'react/jsx-runtime': jsxRuntime, 'react-dom': ReactDOM, 'react-dom/client': ReactDOMClient,
  '@deepseek-ai/cordis': cordis, '@deepseek-ai/dsh-client-store': store,
  '@deepseek-ai/dsh-client-ui-primitives': primitives }
window.__ModuleLoader__ = { load: ({ factory }) => { modules['@deepseek-ai/dsh-client-ui-slots'] = factory() } }
new Function(await (await fetch('/__host-slots.js')).text())()
let renderer
window.__ModuleLoader__ = { load: ({ factory }) => { renderer = factory(name => {
  if (!(name in modules)) name = name.replace(/\/client$/, '')
  if (!(name in modules)) throw new Error(`Unexpected host dependency ${name}`)
  return modules[name]
}) } }
const response = await fetch('/__host-renderer.js')
if (!response.ok) throw new Error('Host renderer bundle is unavailable')
new Function(await response.text())()
const ctx = new cordis.Context()
ctx.provide('modules', { activeRecords: () => [], subscribeModules: () => () => {} })
renderer.apply(ctx)
function atom(initial) {
  let value = initial
  const listeners = new Set<() => void>()
  return { getSnapshot: () => value, subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener) },
    set: next => { value = next; for (const listener of listeners) listener() } }
}
const binding = atom({ key: 'browser-session', ctx, hooks: {}, keyedHooks: {}, props: { sessionId: 'browser-session' } })
ctx.slots.installScope('session', { current: binding, bindingSource: () => binding,
  renderArea: (_value, { children }) => <>{children}</> })
ctx.slots.provideRoot({ hooks: {} })
const state = atom({ lang: 'dsh-ui', code: JSON.stringify({ title: 'Native fence', items: [
  { type: 'text', content: 'DSH 0.4.0-rc.2 native Markdown extension' },
  { type: 'input', id: 'choice', label: 'Choice' }, { type: 'submit', label: 'Send', action: 'continue' },
] }), streaming: true })
function Shell({ renderSlot }) {
  const value = React.useSyncExternalStore(state.subscribe, state.getSnapshot)
  return <><h1>GenUI native fence verification</h1><div data-chat-flow-kind="assistant-step" data-chat-anchor-key="14:assistant-step1:0">
    {renderSlot('conversation.chat.markdown.fence', value, { entryKey: value.lang,
      children: <FenceCodeBlock {...value} labels={codeBlockLabels()} diff={false} /> })}
  </div></>
}
ctx.slots.register({ name: 'root', children: { 'conversation.chat.markdown.fence': { kind: 'hoc', scope: 'session' } } }, Shell)
const actions: unknown[] = []
const dispose = installNativeFenceRenderer(ctx, (...args) => actions.push(args), { subscribe: () => () => {}, getSnapshot: () => false })
ctx.uiRenderer.mount(document.getElementById('app'))
const settingsWrites: PathOp[] = []
function showSettings() {
  const element = document.createElement('div')
  document.body.appendChild(element)
  const snapshot = { status: 'ready' as const, value: {}, user: {}, revision: 1, writable: true }
  ReactDOMClient.createRoot(element).render(<GenuiSettings form={{
    getSnapshot: () => snapshot,
    subscribe: () => () => {},
    mutate: async ops => { settingsWrites.push(...ops); return true },
  }} />)
}
window.fixture = { actions, setClientConfig, showSettings, settingsWrites, set: patch => state.set({ ...state.getSnapshot(), ...patch }),
  panel: () => getPanelSpec('browser-session'), unload: dispose, ctx }
