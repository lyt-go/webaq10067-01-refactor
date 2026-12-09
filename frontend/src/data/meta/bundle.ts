import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：资源捆包 模块元数据。
export const bundleMeta: ModuleMeta = {
  "key": "bundle",
  "name": "资源捆包",
  "entity": "资源捆包",
  "desc": "核对捆包名称与文件数量后执行确认捆包。",
  "fields": [
    "捆包名称",
    "文件数量",
    "总体积",
    "登记编号",
    "负责人",
    "生效版本",
    "附注"
  ],
  "statuses": [
    "草稿",
    "待确认",
    "已确认",
    "已撤回"
  ],
  "actions": [
    "确认捆包",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认捆包": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "资源捆包总数",
    "待确认资源捆包",
    "已确认资源捆包"
  ]
}
