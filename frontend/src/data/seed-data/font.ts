import type { EntryRow } from '../types'

// 由拆分脚本从 src/data/seed.ts 生成：font 模块示例数据。
export const fontSeed: EntryRow[] = [
  {
    "id": 1,
    "status": "草稿",
    "pending": true,
    "abnormal": false,
    "字体名称": "Roboto-Regular",
    "文件格式": "woff2",
    "加载耗时": 450,
    "登记编号": "FONT-0001",
    "负责人": "zhangsan",
    "生效版本": "1.2.0",
    "附注": "主字体已优化"
  },
  {
    "id": 2,
    "status": "待确认",
    "pending": true,
    "abnormal": true,
    "字体名称": "NotoSans-Bold",
    "文件格式": "ttf",
    "加载耗时": 3200,
    "登记编号": "FONT-0002",
    "负责人": "zhangsan",
    "生效版本": "1.2.1",
    "附注": "TTF字体加载慢应转WOFF2"
  },
  {
    "id": 3,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "字体名称": "OpenSans-Regular",
    "文件格式": "woff2",
    "加载耗时": 280,
    "登记编号": "FONT-0003",
    "负责人": "lisi",
    "生效版本": "1.3.0",
    "附注": "辅助字体快速加载"
  },
  {
    "id": 4,
    "status": "已确认",
    "pending": false,
    "abnormal": false,
    "字体名称": "IconFont",
    "文件格式": "woff2",
    "加载耗时": 150,
    "登记编号": "FONT-0004",
    "负责人": "wangwu",
    "生效版本": "1.3.0",
    "附注": "图标字体加载快速"
  }
]
