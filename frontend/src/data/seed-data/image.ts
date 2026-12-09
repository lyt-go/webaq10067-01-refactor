import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：image 模块示例数据。
export const imageSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "图片路径": "/static/banner.jpg",
    "原始尺寸": "1920x640",
    "压缩比": "0.65",
    "登记编号": "IMAG-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "首页横幅已压缩"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "图片路径": "/static/product-hero.png",
    "原始尺寸": "2400x1600",
    "压缩比": "0.92",
    "登记编号": "IMAG-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "主图几乎未压缩"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "图片路径": "/static/search-thumb.jpg",
    "原始尺寸": "400x300",
    "压缩比": "0.30",
    "登记编号": "IMAG-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "搜索缩略图高压缩"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "图片路径": "/static/avatar.webp",
    "原始尺寸": "128x128",
    "压缩比": "0.45",
    "登记编号": "IMAG-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "头像WebP格式"
  }
]
