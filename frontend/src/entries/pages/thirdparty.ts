// 业务入口：thirdparty。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { thirdpartyMeta } from '@/data/meta/thirdparty'
import { thirdpartySeed } from '@/data/seed-data/thirdparty'
import * as thirdpartyDomain from '@/domain/thirdparty'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('thirdparty', { meta: thirdpartyMeta, domain: thirdpartyDomain })
registerSeedRows('thirdparty', thirdpartySeed)

export default createModulePage('thirdparty')
