import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：dom 模块示例数据。
export const domSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "节点标签": "div",
    "子节点数": 120,
    "渲染时刻": "2025-11-20 09:30:01",
    "登记编号": "DOM-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "主容器节点"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "节点标签": "ul",
    "子节点数": 600,
    "渲染时刻": "2025-11-21 14:00:01",
    "登记编号": "DOM-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "评论列表节点膨胀"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "节点标签": "section",
    "子节点数": 35,
    "渲染时刻": "2025-11-22 10:00:01",
    "登记编号": "DOM-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索结果区块"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "节点标签": "article",
    "子节点数": 25,
    "渲染时刻": "2025-11-23 08:00:01",
    "登记编号": "DOM-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "用户信息区域"
  }
]
