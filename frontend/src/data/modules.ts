import type { ModuleMeta } from './types'

// 全量模块目录：仅运营概览等需要全部模块的懒加载块引用。
// 各业务入口只引用 src/data/meta/<key>.ts，避免把全部模块元数据放进首屏脚本。
import { profileMeta } from './meta/profile'
import { bundleMeta } from './meta/bundle'
import { chunkMeta } from './meta/chunk'
import { waterfallMeta } from './meta/waterfall'
import { scriptcostMeta } from './meta/scriptcost'
import { layoutMeta } from './meta/layout'
import { paintMeta } from './meta/paint'
import { cacheMeta } from './meta/cache'
import { prefetchMeta } from './meta/prefetch'
import { fontMeta } from './meta/font'
import { imageMeta } from './meta/image'
import { thirdpartyMeta } from './meta/thirdparty'
import { domMeta } from './meta/dom'
import { lazyMeta } from './meta/lazy'
import { treeMeta } from './meta/tree'
import { reportMeta } from './meta/report'
import { baselineMeta } from './meta/baseline'
import { compareMeta } from './meta/compare'

export const MODULES: ModuleMeta[] = [profileMeta, bundleMeta, chunkMeta, waterfallMeta, scriptcostMeta, layoutMeta, paintMeta, cacheMeta, prefetchMeta, fontMeta, imageMeta, thirdpartyMeta, domMeta, lazyMeta, treeMeta, reportMeta, baselineMeta, compareMeta]

export const MODULE_BY_KEY: Map<string, ModuleMeta> = new Map(
  MODULES.map((item) => [item.key, item]),
)

export function moduleMeta(key: string): ModuleMeta {
  const meta = MODULE_BY_KEY.get(key)
  if (!meta) throw new Error(`没有登记名为 ${key} 的业务模块`)
  return meta
}
