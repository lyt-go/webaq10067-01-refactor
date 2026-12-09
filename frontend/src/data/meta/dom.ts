import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：DOM节点 模块元数据。
export const domMeta: ModuleMeta = {
  "key": "dom",
  "name": "DOM节点",
  "entity": "DOM节点",
  "desc": "核对节点标签与子节点数后执行确认节点。",
  "fields": [
    "节点标签",
    "子节点数",
    "渲染时刻",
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
    "确认节点",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认节点": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "DOM节点总数",
    "待确认DOM节点",
    "已确认DOM节点"
  ]
}
