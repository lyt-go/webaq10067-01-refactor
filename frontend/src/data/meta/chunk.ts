import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：拆包分片 模块元数据。
export const chunkMeta: ModuleMeta = {
  "key": "chunk",
  "name": "拆包分片",
  "entity": "拆包分片",
  "desc": "核对分片编号与所属捆包后执行确认分片。",
  "fields": [
    "分片编号",
    "所属捆包",
    "分片尺寸",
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
    "确认分片",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认分片": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "拆包分片总数",
    "待确认拆包分片",
    "已确认拆包分片"
  ]
}
