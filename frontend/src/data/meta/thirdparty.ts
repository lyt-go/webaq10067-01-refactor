import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：三方脚本 模块元数据。
export const thirdpartyMeta: ModuleMeta = {
  "key": "thirdparty",
  "name": "三方脚本",
  "entity": "三方脚本",
  "desc": "核对脚本来源与注入方式后执行确认三方。",
  "fields": [
    "脚本来源",
    "注入方式",
    "加载后果",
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
    "确认三方",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认三方": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "三方脚本总数",
    "待确认三方脚本",
    "已确认三方脚本"
  ]
}
