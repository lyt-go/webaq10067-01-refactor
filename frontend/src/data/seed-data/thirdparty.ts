import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：thirdparty 模块示例数据。
export const thirdpartySeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "脚本来源": "https://www.googletagmanager.com/gtm.js",
    "注入方式": "script",
    "加载后果": "async",
    "登记编号": "THIR-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "GTM异步加载"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "脚本来源": "https://cdn.ads.com/tracker.js",
    "注入方式": "eval",
    "加载后果": "blocking",
    "登记编号": "THIR-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "广告脚本eval注入阻塞"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "脚本来源": "https://platform.twitter.com/widgets.js",
    "注入方式": "script",
    "加载后果": "async",
    "登记编号": "THIR-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "社交组件异步"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "脚本来源": "https://cdn.sentry.io/sdk.js",
    "注入方式": "script",
    "加载后果": "monitored",
    "登记编号": "THIR-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "Sentry监控脚本"
  }
]
