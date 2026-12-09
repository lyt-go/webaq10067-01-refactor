import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：布局偏移 模块元数据。
export const layoutMeta: ModuleMeta = {
  "key": "layout",
  "name": "布局偏移",
  "entity": "布局偏移",
  "desc": "核对偏移分数与触发元素后执行登记偏移。",
  "fields": [
    "偏移分数",
    "触发元素",
    "记录时刻",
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
    "登记偏移",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "登记偏移": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "布局偏移总数",
    "待确认布局偏移",
    "已确认布局偏移"
  ]
}
