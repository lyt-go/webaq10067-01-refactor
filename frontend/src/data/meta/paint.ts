import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：绘制事件 模块元数据。
export const paintMeta: ModuleMeta = {
  "key": "paint",
  "name": "绘制事件",
  "entity": "绘制事件",
  "desc": "核对事件类型与涉及元素后执行记录事件。",
  "fields": [
    "事件类型",
    "涉及元素",
    "发生时刻",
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
    "记录事件",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "记录事件": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "绘制事件总数",
    "待确认绘制事件",
    "已确认绘制事件"
  ]
}
