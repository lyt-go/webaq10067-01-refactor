// 业务入口：image。Vite 会把本文件及其专属元数据 / 种子 / 领域逻辑拆成独立 chunk。
import { createModulePage } from '../create-module-page'
import { imageMeta } from '@/data/meta/image'
import { imageSeed } from '@/data/seed-data/image'
import * as imageDomain from '@/domain/image'
import { registerModuleRuntime } from '@/data/module-runtime'
import { registerSeedRows } from '@/data/local-store'

registerModuleRuntime('image', { meta: imageMeta, domain: imageDomain })
registerSeedRows('image', imageSeed)

export default createModulePage('image')
