// 业务入口：bundle。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { bundleMeta } from '@/data/meta/bundle'
import { bundleSeed } from '@/data/seed-data/bundle'
import { chunkSeed } from '@/data/seed-data/chunk'
import * as bundleDomain from '@/domain/bundle'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('bundle', { meta: bundleMeta, domain: bundleDomain })
registerSeedRows('bundle', bundleSeed)
// 确认资源捆包会联动把关联的草稿分片推进为待确认，
// 因此捆包入口需要连带具备拆包分片的种子数据（同一浏览器会话内同步落盘）。
registerSeedRows('chunk', chunkSeed)

export default createModulePage('bundle')
