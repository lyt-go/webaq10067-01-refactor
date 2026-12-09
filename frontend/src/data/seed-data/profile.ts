import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：profile 模块示例数据。
export const profileSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "剖面名称": "首页首屏性能剖面",
    "采集时刻": "2025-11-20 09:30:00",
    "页面URL": "https://example.com/home",
    "登记编号": "PROF-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "首次采集基准"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "剖面名称": "商品详情页面试剖",
    "采集时刻": "2025-11-21 14:00:00",
    "页面URL": "https://example.com/product/123",
    "登记编号": "PROF-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "产品图大量加载"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "剖面名称": "搜索列表页剖面",
    "采集时刻": "2025-11-22 10:00:00",
    "页面URL": "https://example.com/search?q=phone",
    "登记编号": "PROF-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "含瀑布流懒加载"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "剖面名称": "用户中心剖面",
    "采集时刻": "2025-11-23 08:00:00",
    "页面URL": "https://example.com/profile",
    "登记编号": "PROF-0004",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "静态页面验证"
  }
]
