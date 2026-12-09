import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：paint 模块示例数据。
export const paintSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "事件类型": "FCP",
    "涉及元素": "#root",
    "发生时刻": "2025-11-20 09:30:02",
    "登记编号": "PAIN-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "首次内容绘制"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "事件类型": "LCP",
    "涉及元素": "img.product-hero",
    "发生时刻": "2025-11-21 14:00:03",
    "登记编号": "PAIN-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "最大内容绘制图片慢"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "事件类型": "FCP",
    "涉及元素": "#app",
    "发生时刻": "2025-11-22 10:00:01",
    "登记编号": "PAIN-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索页首绘合格"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "事件类型": "LCP",
    "涉及元素": "div.user-avatar",
    "发生时刻": "2025-11-23 08:00:03",
    "登记编号": "PAIN-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "用户页面LCP合格"
  }
]
