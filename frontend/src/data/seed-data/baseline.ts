import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：baseline 模块示例数据。
export const baselineSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "基线版本": "1.2.0",
    "测量指标": "FCP",
    "基线数值": "1500",
    "登记编号": "BASE-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "FCP基线1500ms"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "基线版本": "1.2.1",
    "测量指标": "LCP",
    "基线数值": "6500",
    "登记编号": "BASE-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "LCP过高需优化"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "基线版本": "1.3.0",
    "测量指标": "CLS",
    "基线数值": "0.05",
    "登记编号": "BASE-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "CLS基线合格"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "基线版本": "1.3.0",
    "测量指标": "TTI",
    "基线数值": "3200",
    "登记编号": "BASE-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "TTI基线可优化空间"
  }
]
