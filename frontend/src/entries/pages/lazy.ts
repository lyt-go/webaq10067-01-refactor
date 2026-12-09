// 业务入口：lazy。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { lazyMeta } from '@/data/meta/lazy'
import { lazySeed } from '@/data/seed-data/lazy'
import * as lazyDomain from '@/domain/lazy'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('lazy', { meta: lazyMeta, domain: lazyDomain })
registerSeedRows('lazy', lazySeed)

export default createModulePage('lazy')
