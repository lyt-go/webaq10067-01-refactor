import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：字体加载 模块元数据。
export const fontMeta: ModuleMeta = {
  "key": "font",
  "name": "字体加载",
  "entity": "字体加载",
  "desc": "核对字体名称与加载耗时后执行确认字体。",
  "fields": [
    "字体名称",
    "文件格式",
    "加载耗时",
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
    "确认字体",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认字体": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "字体加载总数",
    "待确认字体加载",
    "已确认字体加载"
  ]
}
