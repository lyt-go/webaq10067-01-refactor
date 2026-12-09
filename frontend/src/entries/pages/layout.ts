// 业务入口：layout。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { layoutMeta } from '@/data/meta/layout'
import { layoutSeed } from '@/data/seed-data/layout'
import * as layoutDomain from '@/domain/layout'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('layout', { meta: layoutMeta, domain: layoutDomain })
registerSeedRows('layout', layoutSeed)

export default createModulePage('layout')
