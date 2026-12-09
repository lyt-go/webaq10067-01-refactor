// 业务入口：compare。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { compareMeta } from '@/data/meta/compare'
import { compareSeed } from '@/data/seed-data/compare'
import * as compareDomain from '@/domain/compare'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('compare', { meta: compareMeta, domain: compareDomain })
registerSeedRows('compare', compareSeed)

export default createModulePage('compare')
