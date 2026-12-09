import type { EntryRow } from './types'

// 本地持久化：数据放在 localStorage 里，刷新、关掉再打开都还在。
const STORAGE_KEY = 'perf-profile-desk:entries'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

/**
 * 每个入口 chunk 只登记自己模块的示例数据；运营概览的懒加载块会登记全量种子。
 * 这样直达 /profile 或 /chunk 时，首屏脚本不会携带其余 16 个模块的种子数据。
 */
const seedProviders = new Map<string, EntryRow[]>()

export function registerSeedRows(key: string, rows: EntryRow[]): void {
  seedProviders.set(key, clone(rows))
  // 存储缓存可能已经由同会话内的另一个入口初始化（例如先打开资源捆包，
  // 它连带登记了拆包分片种子）；新登记的键若尚不存在，立即补播种并落盘，
  // 但绝不能覆盖已经从 localStorage 读出 / 被业务动作更新过的记录。
  if (cache !== null && !(key in cache)) {
    cache = { ...cache, [key]: clone(rows) }
    persist(cache)
  }
}

export function registerAllSeedRows(rowsByKey: Record<string, EntryRow[]>): void {
  for (const [key, rows] of Object.entries(rowsByKey)) {
    seedProviders.set(key, clone(rows))
  }
}

function fallbackSeeds(): Record<string, EntryRow[]> {
  return Object.fromEntries(
    [...seedProviders.entries()].map(([key, rows]) => [key, clone(rows)]),
  )
}

function persist(data: Record<string, EntryRow[]>): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }
}

function readStorage(): Record<string, EntryRow[]> {
  const fallback = fallbackSeeds()
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback
  }
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    persist(fallback)
    return fallback
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, EntryRow[]>
    // 已持久化的数据优先；缺失的键用已登记的种子补齐。
    return { ...fallback, ...parsed }
  } catch {
    persist(fallback)
    return fallback
  }
}

let cache: Record<string, EntryRow[]> | null = null

export function allRows(): Record<string, EntryRow[]> {
  if (cache === null) {
    cache = readStorage()
  }
  return cache
}

export function listRows(key: string): EntryRow[] {
  return allRows()[key] ?? []
}

export function saveRows(key: string, rows: EntryRow[]): void {
  const next = { ...allRows(), [key]: rows }
  cache = next
  persist(next)
}

export function resetRows(key: string): EntryRow[] {
  const rows = clone(seedProviders.get(key) ?? [])
  saveRows(key, rows)
  return rows
}

export function storageKey(): string {
  return STORAGE_KEY
}
