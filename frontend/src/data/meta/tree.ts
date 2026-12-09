import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：摇树结果 模块元数据。
export const treeMeta: ModuleMeta = {
  "key": "tree",
  "name": "摇树结果",
  "entity": "摇树结果",
  "desc": "核对入口模块与移除导出后执行确认摇树。",
  "fields": [
    "入口模块",
    "移除导出",
    "回收体积",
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
    "确认摇树",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认摇树": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "摇树结果总数",
    "待确认摇树结果",
    "已确认摇树结果"
  ]
}
