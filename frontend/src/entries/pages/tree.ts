// 业务入口：tree。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { treeMeta } from '@/data/meta/tree'
import { treeSeed } from '@/data/seed-data/tree'
import * as treeDomain from '@/domain/tree'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('tree', { meta: treeMeta, domain: treeDomain })
registerSeedRows('tree', treeSeed)

export default createModulePage('tree')
