/** Evaluate the exact browser entry and its embedded chunks with the same React instances as the fixture. */
import * as React from 'react'
import * as jsxRuntime from 'react/jsx-runtime'
import * as ReactDOM from 'react-dom'
import * as store from '@deepseek-ai/dsh-client-store'

const builtins: Record<string, unknown> = {
  react: React, 'react/jsx-runtime': jsxRuntime, 'react-dom': ReactDOM, '@deepseek-ai/dsh-client-store': store,
}
type Factory = (require: (id: string) => unknown) => typeof import('@deepseek-ai/dsh-client-ui-primitives')
const factories = new Map<string, Factory>()
const loaded = new Map<string, ReturnType<Factory>>()
function load(id: string): ReturnType<Factory> {
  const cached = loaded.get(id)
  if (cached) return cached
  const factory = factories.get(id)
  if (!factory) throw new Error(`Unregistered fixture dependency ${id}`)
  const value = factory(name => Object.hasOwn(builtins, name) ? builtins[name] : load(name))
  loaded.set(id, value)
  return value
}
const response = await fetch('/__host-primitives.js')
if (!response.ok) throw new Error('Host primitives unavailable')
const loader = { load({ chunk, factory }: { chunk?: string, factory: Factory }) {
  factories.set(chunk ? './' + chunk : 'main', factory)
} }
const host = window as unknown as { __ModuleLoader__?: unknown }
const previous = host.__ModuleLoader__
host.__ModuleLoader__ = loader
try { new Function(await response.text())() } finally { host.__ModuleLoader__ = previous }
export const { CodeBlock, FenceCodeBlock, JsonTree, DiffBlock, writeClipboard } = load('main')
