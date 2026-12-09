import { defineComponent, h } from 'vue'
import type { LocationQuery } from 'vue-router'
import { useRoute } from 'vue-router'

import WorkbenchView from '@/views/WorkbenchView.vue'
import { moduleRuntime } from '@/data/module-runtime'

/**
 * 每个业务入口 chunk 的默认组件：把模块 key 固化给共享工作台，
 * 并把深链 query 转成首屏筛选条件（例如 /chunk?bundle=vendor-utils
 * 会直接按“所属捆包”过滤出该捆包实际关联的分片）。
 */
export function createModulePage(key: string) {
  return defineComponent({
    name: `ModulePage_${key}`,
    setup() {
      const route = useRoute()
      return () =>
        h(WorkbenchView, {
          moduleKey: key,
          initialFilters: initialFiltersFromQuery(key, route.query),
        })
    },
  })
}

function initialFiltersFromQuery(key: string, query: LocationQuery): Record<string, string> {
  const filters: Record<string, string> = {}

  // 资源捆包 → 拆包分片的跨模块深链：?bundle=<捆包名称>
  if (key === 'chunk') {
    const bundle = asString(query.bundle)
    if (bundle) filters['所属捆包'] = bundle
  }
  if (key === 'bundle') {
    const bundle = asString(query.bundle)
    if (bundle) filters['捆包名称'] = bundle
  }

  // 通用约定：query 键与模块字段同名时直接预填（仅取文本值）。
  let fields: string[] = []
  try {
    fields = moduleRuntime(key).meta.fields
  } catch {
    fields = []
  }
  for (const field of fields) {
    const value = asString(query[field])
    if (value) filters[field] = value
  }
  return filters
}

function asString(value: LocationQuery[string] | undefined): string {
  if (typeof value === 'string') return value.trim()
  return ''
}
