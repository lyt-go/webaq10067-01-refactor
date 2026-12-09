// 业务入口：dom。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { domMeta } from '@/data/meta/dom'
import { domSeed } from '@/data/seed-data/dom'
import * as domDomain from '@/domain/dom'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('dom', { meta: domMeta, domain: domDomain })
registerSeedRows('dom', domSeed)

export default createModulePage('dom')
