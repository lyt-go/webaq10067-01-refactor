// 业务入口：waterfall。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { waterfallMeta } from '@/data/meta/waterfall'
import { waterfallSeed } from '@/data/seed-data/waterfall'
import * as waterfallDomain from '@/domain/waterfall'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('waterfall', { meta: waterfallMeta, domain: waterfallDomain })
registerSeedRows('waterfall', waterfallSeed)

export default createModulePage('waterfall')
