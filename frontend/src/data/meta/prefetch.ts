import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：预加载项 模块元数据。
export const prefetchMeta: ModuleMeta = {
  "key": "prefetch",
  "name": "预加载项",
  "entity": "预加载项",
  "desc": "核对目标路径与预载策略后执行确认预载。",
  "fields": [
    "目标路径",
    "预载策略",
    "触发时机",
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
    "确认预载",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认预载": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "预加载项总数",
    "待确认预加载项",
    "已确认预加载项"
  ]
}
