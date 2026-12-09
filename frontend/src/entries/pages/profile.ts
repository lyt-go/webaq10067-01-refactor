// 业务入口：profile。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { profileMeta } from '@/data/meta/profile'
import { profileSeed } from '@/data/seed-data/profile'
import * as profileDomain from '@/domain/profile'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('profile', { meta: profileMeta, domain: profileDomain })
registerSeedRows('profile', profileSeed)

export default createModulePage('profile')
