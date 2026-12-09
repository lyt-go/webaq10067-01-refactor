// 业务入口：report。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { reportMeta } from '@/data/meta/report'
import { reportSeed } from '@/data/seed-data/report'
import * as reportDomain from '@/domain/report'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('report', { meta: reportMeta, domain: reportDomain })
registerSeedRows('report', reportSeed)

export default createModulePage('report')
