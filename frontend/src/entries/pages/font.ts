// 业务入口：font。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { fontMeta } from '@/data/meta/font'
import { fontSeed } from '@/data/seed-data/font'
import * as fontDomain from '@/domain/font'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('font', { meta: fontMeta, domain: fontDomain })
registerSeedRows('font', fontSeed)

export default createModulePage('font')
