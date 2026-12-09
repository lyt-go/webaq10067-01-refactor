// 业务入口：baseline。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { baselineMeta } from '@/data/meta/baseline'
import { baselineSeed } from '@/data/seed-data/baseline'
import * as baselineDomain from '@/domain/baseline'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('baseline', { meta: baselineMeta, domain: baselineDomain })
registerSeedRows('baseline', baselineSeed)

export default createModulePage('baseline')
