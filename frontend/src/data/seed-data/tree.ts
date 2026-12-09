import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：tree 模块示例数据。
export const treeSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "入口模块": "src/main.ts",
    "移除导出": 42,
    "回收体积": "128KB",
    "登记编号": "TREE-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "主入口摇树优化"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "入口模块": "src/pages/Product.ts",
    "移除导出": 85,
    "回收体积": "340KB",
    "登记编号": "TREE-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "商品页大量移除"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "入口模块": "src/pages/Search.ts",
    "移除导出": 18,
    "回收体积": "56KB",
    "登记编号": "TREE-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索页摇树结果"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "入口模块": "src/pages/User.ts",
    "移除导出": 65,
    "回收体积": "185KB",
    "登记编号": "TREE-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "用户页摇树优化"
  }
]
