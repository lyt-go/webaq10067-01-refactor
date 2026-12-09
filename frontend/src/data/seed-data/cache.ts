import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：cache 模块示例数据。
export const cacheSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "资源路径": "/static/vendor.js",
    "缓存命中": "hit",
    "过期策略": "max-age=31536000",
    "登记编号": "CACH-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "长缓存vendor"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "资源路径": "/api/product/info",
    "缓存命中": "miss",
    "过期策略": "no-cache",
    "登记编号": "CACH-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "商品API未缓存"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "资源路径": "/static/search.css",
    "缓存命中": "hit",
    "过期策略": "max-age=604800",
    "登记编号": "CACH-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索CSS缓存一周"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "资源路径": "/static/logo.png",
    "缓存命中": "hit",
    "过期策略": "immutable",
    "登记编号": "CACH-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "Logo永久缓存"
  }
]
