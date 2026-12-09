// 业务入口：chunk。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { chunkMeta } from '@/data/meta/chunk'
import { chunkSeed } from '@/data/seed-data/chunk'
import * as chunkDomain from '@/domain/chunk'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('chunk', { meta: chunkMeta, domain: chunkDomain })
registerSeedRows('chunk', chunkSeed)

export default createModulePage('chunk')
