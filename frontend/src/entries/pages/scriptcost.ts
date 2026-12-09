// 业务入口：scriptcost。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { scriptcostMeta } from '@/data/meta/scriptcost'
import { scriptcostSeed } from '@/data/seed-data/scriptcost'
import * as scriptcostDomain from '@/domain/scriptcost'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('scriptcost', { meta: scriptcostMeta, domain: scriptcostDomain })
registerSeedRows('scriptcost', scriptcostSeed)

export default createModulePage('scriptcost')
