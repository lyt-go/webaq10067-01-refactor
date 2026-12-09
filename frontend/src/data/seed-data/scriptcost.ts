import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：scriptcost 模块示例数据。
export const scriptcostSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "脚本路径": "/static/vendor.js",
    "解析耗时": 85,
    "执行耗时": 320,
    "登记编号": "SCRI-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "基础库脚本"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "脚本路径": "/static/product-detail.js",
    "解析耗时": 240,
    "执行耗时": 1560,
    "登记编号": "SCRI-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "详情页脚本耗时高"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "脚本路径": "/static/search.js",
    "解析耗时": 55,
    "执行耗时": 180,
    "登记编号": "SCRI-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索页脚本已优化"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "脚本路径": "https://cdn.thirdparty.com/analytics.js",
    "解析耗时": 30,
    "执行耗时": 45,
    "登记编号": "SCRI-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "三方统计脚本"
  }
]
