import type { ModuleMeta } from '../types'

// 由拆分脚本从 src/data/modules.ts 生成：图片加载 模块元数据。
export const imageMeta: ModuleMeta = {
  "key": "image",
  "name": "图片加载",
  "entity": "图片加载",
  "desc": "核对图片路径与压缩比后执行确认图片。",
  "fields": [
    "图片路径",
    "原始尺寸",
    "压缩比",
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
    "确认图片",
    "提交确认",
    "撤回记录"
  ],
  "hold": null,
  "actionTargets": {
    "确认图片": "已确认",
    "提交确认": "待确认",
    "撤回记录": "已撤回"
  },
  "metrics": [
    "图片加载总数",
    "待确认图片加载",
    "已确认图片加载"
  ]
}
