import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：compare 模块示例数据。
export const compareSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "基准剖面": "首页首屏性能剖面",
    "目标剖面": "商品详情页面试剖",
    "差异比率": "12.5",
    "登记编号": "COMP-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "首页vs详情页"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "基准剖面": "首页首屏性能剖面",
    "目标剖面": "搜索列表页剖面",
    "差异比率": "-8.3",
    "登记编号": "COMP-0002",
    "负责人": "zhangsan",
    "生效版本": "1.3.0",
    "附注": "首页vs搜索"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "基准剖面": "搜索列表页剖面",
    "目标剖面": "用户中心剖面",
    "差异比率": "5.2",
    "登记编号": "COMP-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索vs用户"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "基准剖面": "商品详情页面试剖",
    "目标剖面": "搜索列表页剖面",
    "差异比率": "15.8",
    "登记编号": "COMP-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "详情vs搜索"
  }
]
