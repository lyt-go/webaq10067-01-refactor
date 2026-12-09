import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：剖析剖面 模块元数据。
export const profileMeta: ModuleMeta = {
  "key": "profile",
  "name": "剖析剖面",
  "entity": "剖析剖面",
  "desc": "负责人核对剖面名称与采集时刻后执行确认剖面。",
  "fields": [
    "剖面名称",
    "采集时刻",
    "页面URL",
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
    "确认剖面",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认剖面": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "剖析剖面总数",
    "待确认剖析剖面",
    "已确认剖析剖面"
  ]
}
