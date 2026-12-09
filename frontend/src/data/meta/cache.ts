import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：缓存策略 模块元数据。
export const cacheMeta: ModuleMeta = {
  "key": "cache",
  "name": "缓存策略",
  "entity": "缓存策略",
  "desc": "核对资源路径与缓存命中后执行确认策略。",
  "fields": [
    "资源路径",
    "缓存命中",
    "过期策略",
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
    "确认策略",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认策略": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "缓存策略总数",
    "待确认缓存策略",
    "已确认缓存策略"
  ]
}
