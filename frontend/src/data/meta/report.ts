import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：性能报告 模块元数据。
export const reportMeta: ModuleMeta = {
  "key": "report",
  "name": "性能报告",
  "entity": "性能报告",
  "desc": "核对报告标题与覆盖版本后执行发布报告。",
  "fields": [
    "报告标题",
    "覆盖版本",
    "生成时刻",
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
    "发布报告",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "发布报告": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "性能报告总数",
    "待确认性能报告",
    "已确认性能报告"
  ]
}
