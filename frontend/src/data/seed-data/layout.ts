import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：layout 模块示例数据。
export const layoutSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "偏移分数": "0.02",
    "触发元素": ".header-banner",
    "记录时刻": "2025-11-20 09:30:05",
    "登记编号": "LAYO-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "横幅轻微抖动"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "偏移分数": "0.35",
    "触发元素": ".product-image",
    "记录时刻": "2025-11-21 14:00:02",
    "登记编号": "LAYO-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "商品图严重偏移"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "偏移分数": "0.01",
    "触发元素": ".search-result",
    "记录时刻": "2025-11-22 10:00:01",
    "登记编号": "LAYO-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索列表稳定"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "偏移分数": "0.05",
    "触发元素": ".sidebar-menu",
    "记录时刻": "2025-11-23 08:00:01",
    "登记编号": "LAYO-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "侧边栏小偏移"
  }
]
