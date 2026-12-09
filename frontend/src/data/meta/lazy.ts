import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：懒加载项 模块元数据。
export const lazyMeta: ModuleMeta = {
  "key": "lazy",
  "name": "懒加载项",
  "entity": "懒加载项",
  "desc": "核对组件路径与可见阈值后执行确认懒载。",
  "fields": [
    "组件路径",
    "可见阈值",
    "触发滚动",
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
    "确认懒载",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认懒载": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "懒加载项总数",
    "待确认懒加载项",
    "已确认懒加载项"
  ]
}
