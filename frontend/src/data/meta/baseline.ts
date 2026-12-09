import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：性能基线 模块元数据。
export const baselineMeta: ModuleMeta = {
  "key": "baseline",
  "name": "性能基线",
  "entity": "性能基线",
  "desc": "核对基线版本与基线数值后执行登记基线。",
  "fields": [
    "基线版本",
    "测量指标",
    "基线数值",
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
    "登记基线",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "登记基线": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "性能基线总数",
    "待确认性能基线",
    "已确认性能基线"
  ]
}
