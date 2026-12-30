import { readFile } from 'node:fs/promises'
import { satisfies } from 'semver'
import { describe, expect, it } from 'vitest'

const pkg = JSON.parse(await readFile('package.json', 'utf8')) as {
  peerDependencies: Record<string, string>
  engines: { dsh: string }
}
const dshPeers = Object.entries(pkg.peerDependencies).filter(([name]) => name.startsWith('@deepseek-ai/dsh-'))
const floor = '>=0.4.0-rc.2'
const versionCases = [
  ['0.2.2-rc.5', false],
  ['0.3.0-rc.4', false],
  ['0.4.0-rc.1', false],
  ['0.4.0-rc.2', true],
  ['0.4.0', true],
  ['1.0.0', true],
] as const

describe('DSH peer version ranges (fork policy)', () => {
  it('covers all 21 DSH packages', () => {
    expect(dshPeers).toHaveLength(21)
  })

  it.each(versionCases)('%s support matches every DSH peer range', (version, expected) => {
    const mismatches = dshPeers
      .filter(([, range]) => satisfies(version, range, { includePrerelease: true }) !== expected)
      .map(([name]) => name)
    expect(mismatches).toEqual([])
  })

  it('uses one open floor for every peer and engines.dsh', () => {
    expect(pkg.engines.dsh).toBe(floor)
    expect(dshPeers.every(([, range]) => range === floor)).toBe(true)
  })
})
