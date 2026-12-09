import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：waterfall 模块示例数据。
export const waterfallSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "请求编号": "WATE-0001",
    "资源路径": "/api/home/config",
    "耗时毫秒": 350,
    "登记编号": "WATE-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "主配置接口"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "请求编号": "WATE-0002",
    "资源路径": "/static/product-gallery.js",
    "耗时毫秒": 8200,
    "登记编号": "WATE-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "长耗时脚本加载"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "请求编号": "WATE-0003",
    "资源路径": "/api/search/query",
    "耗时毫秒": 220,
    "登记编号": "WATE-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索API调用"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "请求编号": "WATE-0004",
    "资源路径": "/static/font-roboto.woff2",
    "耗时毫秒": 450,
    "登记编号": "WATE-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "字体资源加载"
  }
]
