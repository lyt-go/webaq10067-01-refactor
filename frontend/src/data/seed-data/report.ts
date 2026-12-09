import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：report 模块示例数据。
export const reportSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "报告标题": "2025年11月性能月报",
    "覆盖版本": "1.2.x",
    "生成时刻": "2025-11-30",
    "登记编号": "REPO-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "月度汇总"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "报告标题": "商品详情页性能专项",
    "覆盖版本": "1.2.1",
    "生成时刻": "2025-11-25",
    "登记编号": "REPO-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "详情页异常分析"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "报告标题": "搜索功能性能优化报告",
    "覆盖版本": "1.3.0",
    "生成时刻": "2025-11-28",
    "登记编号": "REPO-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索优化对比"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "报告标题": "静态页面性能基线报告",
    "覆盖版本": "1.3.0",
    "生成时刻": "2025-12-01",
    "登记编号": "REPO-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "静态页基线建立"
  }
]
