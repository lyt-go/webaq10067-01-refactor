import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：lazy 模块示例数据。
export const lazySeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "组件路径": "components/InfiniteScroll.vue",
    "可见阈值": "0.2",
    "触发滚动": 300,
    "登记编号": "LAZY-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "无限滚动组件"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "组件路径": "components/ReviewsSection.vue",
    "可见阈值": "0.9",
    "触发滚动": 1500,
    "登记编号": "LAZY-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "评论组件加载过晚"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "组件路径": "components/ProductGallery.vue",
    "可见阈值": "0.1",
    "触发滚动": 500,
    "登记编号": "LAZY-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "图片画廊懒加载"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "组件路径": "components/UserPosts.vue",
    "可见阈值": "0.3",
    "触发滚动": 200,
    "登记编号": "LAZY-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "用户动态懒加载"
  }
]
