// 业务入口：cache。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { cacheMeta } from '@/data/meta/cache'
import { cacheSeed } from '@/data/seed-data/cache'
import * as cacheDomain from '@/domain/cache'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('cache', { meta: cacheMeta, domain: cacheDomain })
registerSeedRows('cache', cacheSeed)

export default createModulePage('cache')
