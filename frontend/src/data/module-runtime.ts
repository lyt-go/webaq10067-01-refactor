import type { EntryRow, ModuleMeta } from '@/data/types'

/**
 * 每个业务入口的领域模块只实现它自己的校验 / 动作规则 / 聚合 / 异常检测。
 * 入口 chunk 求值时把自己的领域实现登记到这里，共享的 local-service 与
 * WorkbenchView 因此不需要静态引入全部 18 个领域模块。
 */
export interface DomainModule {
  validate: (values: Record<string, string>) => string[]
  actionTarget: (action: string) => string | undefined
  validateCrossModule?: (values: Record<string, string>) => string[]
  aggregations?: (rows: EntryRow[]) => Record<string, unknown> | null
  detectAnomalies?: (rows: EntryRow[]) => { rowId: number; message: string }[]
}

export interface ModuleRuntime {
  meta: ModuleMeta
  domain: DomainModule
}

const runtimes = new Map<string, ModuleRuntime>()

export function registerModuleRuntime(key: string, runtime: ModuleRuntime): void {
  runtimes.set(key, runtime)
}

export function hasModuleRuntime(key: string): boolean {
  return runtimes.has(key)
}

export function moduleRuntime(key: string): ModuleRuntime {
  const runtime = runtimes.get(key)
  if (!runtime) {
    throw new Error(`没有登记名为 ${key} 的业务模块入口`)
  }
  return runtime
}

export function registeredModuleKeys(): string[] {
  return [...runtimes.keys()]
}
