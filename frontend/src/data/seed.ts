import type { EntryRow } from './types'

// 全量示例数据聚合：仅运营概览首访播种使用。
// 各业务入口只登记自己需要的 seed-data/<key>.ts。
import { profileSeed } from './seed-data/profile'
import { bundleSeed } from './seed-data/bundle'
import { chunkSeed } from './seed-data/chunk'
import { waterfallSeed } from './seed-data/waterfall'
import { scriptcostSeed } from './seed-data/scriptcost'
import { layoutSeed } from './seed-data/layout'
import { paintSeed } from './seed-data/paint'
import { cacheSeed } from './seed-data/cache'
import { prefetchSeed } from './seed-data/prefetch'
import { fontSeed } from './seed-data/font'
import { imageSeed } from './seed-data/image'
import { thirdpartySeed } from './seed-data/thirdparty'
import { domSeed } from './seed-data/dom'
import { lazySeed } from './seed-data/lazy'
import { treeSeed } from './seed-data/tree'
import { reportSeed } from './seed-data/report'
import { baselineSeed } from './seed-data/baseline'
import { compareSeed } from './seed-data/compare'

export const SEED_ROWS: Record<string, EntryRow[]> = {
  "profile": profileSeed,
  "bundle": bundleSeed,
  "chunk": chunkSeed,
  "waterfall": waterfallSeed,
  "scriptcost": scriptcostSeed,
  "layout": layoutSeed,
  "paint": paintSeed,
  "cache": cacheSeed,
  "prefetch": prefetchSeed,
  "font": fontSeed,
  "image": imageSeed,
  "thirdparty": thirdpartySeed,
  "dom": domSeed,
  "lazy": lazySeed,
  "tree": treeSeed,
  "report": reportSeed,
  "baseline": baselineSeed,
  "compare": compareSeed,
}
