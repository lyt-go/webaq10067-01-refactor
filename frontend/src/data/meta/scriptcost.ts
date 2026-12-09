import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：脚本开销 模块元数据。
export const scriptcostMeta: ModuleMeta = {
  "key": "scriptcost",
  "name": "脚本开销",
  "entity": "脚本开销",
  "desc": "核对脚本路径与解析耗时后执行确认开销。",
  "fields": [
    "脚本路径",
    "解析耗时",
    "执行耗时",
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
    "确认开销",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认开销": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "脚本开销总数",
    "待确认脚本开销",
    "已确认脚本开销"
  ]
}
