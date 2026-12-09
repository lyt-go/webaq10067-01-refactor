// 业务入口：paint。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { paintMeta } from '@/data/meta/paint'
import { paintSeed } from '@/data/seed-data/paint'
import * as paintDomain from '@/domain/paint'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('paint', { meta: paintMeta, domain: paintDomain })
registerSeedRows('paint', paintSeed)

export default createModulePage('paint')
