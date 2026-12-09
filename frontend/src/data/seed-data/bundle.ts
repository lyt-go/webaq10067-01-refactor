import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：bundle 模块示例数据。
export const bundleSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "捆包名称": "vendor-utils",
    "文件数量": 15,
    "总体积": "2.5MB",
    "登记编号": "BUND-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "公共工具库捆包"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "捆包名称": "product-detail",
    "文件数量": 45,
    "总体积": "8.2MB",
    "登记编号": "BUND-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "商品详情页捆包过大"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "捆包名称": "search-bundle",
    "文件数量": 22,
    "总体积": "3.1MB",
    "登记编号": "BUND-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索页捆包已优化"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "捆包名称": "common-shared",
    "文件数量": 30,
    "总体积": "5.0MB",
    "登记编号": "BUND-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "跨页面共享捆包"
  }
]
