import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：加载时序 模块元数据。
export const waterfallMeta: ModuleMeta = {
  "key": "waterfall",
  "name": "加载时序",
  "entity": "加载时序",
  "desc": "核对请求编号与资源路径后执行记录时序。",
  "fields": [
    "请求编号",
    "资源路径",
    "耗时毫秒",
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
    "记录时序",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "记录时序": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "加载时序总数",
    "待确认加载时序",
    "已确认加载时序"
  ]
}
