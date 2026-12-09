import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：对比分析 模块元数据。
export const compareMeta: ModuleMeta = {
  "key": "compare",
  "name": "对比分析",
  "entity": "对比分析",
  "desc": "核对基准剖面与目标剖面后执行生成对比。",
  "fields": [
    "基准剖面",
    "目标剖面",
    "差异比率",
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
    "生成对比",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "生成对比": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "对比分析总数",
    "待确认对比分析",
    "已确认对比分析"
  ]
}
