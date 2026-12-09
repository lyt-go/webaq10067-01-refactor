import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：prefetch 模块示例数据。
export const prefetchSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "目标路径": "/static/product-list.js",
    "预载策略": "prefetch",
    "触发时机": "viewport",
    "登记编号": "PREF-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "列表页可见预取"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "目标路径": "/static/checkout.js",
    "预载策略": "preload",
    "触发时机": "click",
    "登记编号": "PREF-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "结算页点击预加载"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "目标路径": "/static/search-results.js",
    "预载策略": "dns-prefetch",
    "触发时机": "hover",
    "登记编号": "PREF-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索结果DNS预解析"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "目标路径": "https://api.example.com",
    "预载策略": "preconnect",
    "触发时机": "idle",
    "登记编号": "PREF-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "API域名空闲预连接"
  }
]
