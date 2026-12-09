import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：chunk 模块示例数据。
export const chunkSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "分片编号": "CHUN-0001",
    "所属捆包": "vendor-utils",
    "分片尺寸": "128KB",
    "登记编号": "CHUN-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "lodash子集分片"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "分片编号": "CHUN-0002",
    "所属捆包": "product-detail",
    "分片尺寸": "512KB",
    "登记编号": "CHUN-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "图片组件分片体积大"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "分片编号": "CHUN-0003",
    "所属捆包": "search-bundle",
    "分片尺寸": "64KB",
    "登记编号": "CHUN-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索结果分片"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "分片编号": "CHUN-0004",
    "所属捆包": "common-shared",
    "分片尺寸": "200KB",
    "登记编号": "CHUN-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "公共组件分片"
  }
]
