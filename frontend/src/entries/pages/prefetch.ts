// 业务入口：prefetch。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { prefetchMeta } from '@/data/meta/prefetch'
import { prefetchSeed } from '@/data/seed-data/prefetch'
import * as prefetchDomain from '@/domain/prefetch'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('prefetch', { meta: prefetchMeta, domain: prefetchDomain })
registerSeedRows('prefetch', prefetchSeed)

export default createModulePage('prefetch')
