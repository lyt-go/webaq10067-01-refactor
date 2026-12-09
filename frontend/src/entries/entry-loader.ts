import type { Component } from 'vue'

/**
 * 业务入口脚本的懒加载表。
 *
 * 每个 src/entries/pages/<key>.ts 都会被 Vite 拆成独立 chunk：
 * 直达 /profile 只会拉取 profile 入口链，/chunk 同理；
 * 先点 bundle 再点 chunk 时，两个 chunk 可能并发在途，
 * 由 EntryLoadController 的代次令牌保证迟到的响应被丢弃。
 */
export interface EntryModule {
  default: Component
}

const pageLoaders = import.meta.glob<EntryModule>('./pages/*.ts')

const KEY_PATTERN = /^\.\/pages\/([a-z]+)\.ts$/

export function entryChunkPath(key: string): string {
  return `./pages/${key}.ts`
}

export function loadEntryModule(key: string): Promise<EntryModule> {
  const loader = pageLoaders[entryChunkPath(key)]
  if (!loader) {
    return Promise.reject(new Error(`未注册的业务入口：${key}`))
  }
  return loader()
}

export function knownEntryKeys(): string[] {
  return Object.keys(pageLoaders)
    .map((path) => KEY_PATTERN.exec(path)?.[1] ?? '')
    .filter(Boolean)
}

export type LoadOutcome =
  | { ok: true; component: Component }
  | { ok: false; stale: true; error: Error }
  | { ok: false; stale: false; error: Error }

/**
 * 代次守卫的入口加载控制器：
 * - 每次 select 都使上一次在途加载失效；
 * - 迟到的 resolve/reject 一律标记为 stale，调用方不得渲染或落状态；
 * - 重试就是对“当前目标 key”重新 select，URL 与目标保持不变。
 */
export class EntryLoadController {
  private generation = 0

  async select(key: string): Promise<LoadOutcome> {
    const token = ++this.generation
    try {
      const mod = await loadEntryModule(key)
      if (token !== this.generation) {
        return { ok: false, stale: true, error: new Error(`入口 ${key} 的响应已过期`) }
      }
      return { ok: true, component: mod.default }
    } catch (error) {
      const normalized = error instanceof Error ? error : new Error(String(error))
      if (token !== this.generation) {
        return { ok: false, stale: true, error: normalized }
      }
      return { ok: false, stale: false, error: normalized }
    }
  }

  /** 组件卸载或目标切换时调用，使所有在途回调失效。 */
  invalidate(): void {
    this.generation += 1
  }
}
