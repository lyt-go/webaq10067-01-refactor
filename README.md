# 性能剖析分析台

登记性能剖析剖面，核对操作前后的资源传输时间序列及脚本加载差异。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── index.html            工作台外壳入口（Vue + 路由 + 侧边导航）
│   ├── desk.html / desk.js / profile.js   路线图册多页示例（动态 import 剖面模块）
│   ├── src/
│   │   ├── main.ts           启动 Vue 应用与路由
│   │   ├── App.vue           应用外壳与模块导航（导航项带 data-testid="nav-<key>"）
│   │   ├── router/index.ts   `/` 概览懒加载；`/:moduleKey` 统一进入入口宿主
│   │   ├── components/ModuleEntryRoute.vue  入口宿主：加载态 / 失败重试 / 返回安全
│   │   ├── entries/
│   │   │   ├── entry-loader.ts   import.meta.glob 分块表 + 代次守卫 EntryLoadController
│   │   │   ├── create-module-page.ts  把模块 key 与深链 query 传给共享工作台
│   │   │   ├── history-marker.ts     失败访问的 history.state / sessionStorage 标记
│   │   │   └── pages/<key>.ts         每个模块一个入口 chunk：登记 meta/seed/domain
│   │   ├── views/WorkbenchView.vue   全部模块共享工作台（表格、筛选、动作、弹窗）
│   │   ├── api/local-service.ts      本地数据服务：列表、筛选、动作流转、导出（按入口登记的领域）
│   │   ├── api/overview-service.ts   运营概览专用：全量目录 + 全量种子（独立懒加载块）
│   │   ├── data/
│   │   │   ├── modules.ts            全量模块目录（仅概览懒加载块引用）
│   │   │   ├── meta/<key>.ts         各模块元数据（随入口 chunk 加载）
│   │   │   ├── seed.ts               全量示例数据聚合（仅概览首访播种）
│   │   │   ├── seed-data/<key>.ts    各模块示例数据（随入口 chunk 加载）
│   │   │   ├── module-runtime.ts     入口运行时注册表（meta + domain）
│   │   │   └── local-store.ts        localStorage 持久化与按入口种子登记
│   │   ├── domain/<模块>.ts          每个模块独立的数据计算与状态逻辑
│   │   └── vite.config.ts            多页输入 + manualChunks（vendor/workbench/entry-<key>）
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 入口分包与首屏传输

生产构建按业务入口拆分脚本：外壳只静态加载 `vendor`（Vue + vue-router）与 `app`
（外壳、路由、入口宿主）；直达 `/profile`、`/chunk` 时才动态加载
`workbench`（共享工作台 + 数据服务）、`data-store` 与对应的 `entry-<key>`
（该模块的元数据、种子与领域办理逻辑）。资源捆包入口会连带登记拆包分片种子，
保证“确认捆包 → 同步待确认分片 → 清单继续办理”在同一浏览器会话内闭环。

在禁用缓存的全新页面中分别直达 `/profile` 与 `/chunk`，从打开链接到首批记录的
动作按钮可操作，脚本传输量（Resource Timing `transferSize`，`vite preview`
自带 gzip）均约 51 KB，低于 55000 B 上限。

并发与失败语义：

- 先点资源捆包、趁其入口脚本在途再点拆包分片时，`EntryLoadController` 的代次
  令牌与宿主卸载守卫会丢弃迟到响应，最后一次选择始终获胜，旧入口记录不会进入新页面。
- 目标入口脚本加载失败时显示错误面板与“重试”按钮（`data-testid="entry-retry"`）；
  重试在原目标 `/<key>` 整页重载（浏览器会缓存同一失败模块 URL 的拒绝结果，
  同 URL 再 import 不会重新请求），成功后仍可办理同一笔待确认记录。
- 失败的历史访问会写入 `history.state` 与 `sessionStorage` 标记；浏览器返回
  （含整页返回后的 `back_forward` 重载）时恢复失败面板，不会自动变成可办理页面，
  直到用户在原目标显式重试成功。
- 资源捆包行提供“查看关联分片”（`data-testid="related-chunk-<id>"`），跳转
  `/chunk?bundle=<捆包名称>` 并按“所属捆包”预筛，只展示该捆包实际关联的分片。


## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建：

```bash
cd frontend
npm run build
```

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 剖析剖面 | `profile` | 剖析剖面 | 剖面名称、采集时刻、页面URL |
| 资源捆包 | `bundle` | 资源捆包 | 捆包名称、文件数量、总体积 |
| 拆包分片 | `chunk` | 拆包分片 | 分片编号、所属捆包、分片尺寸 |
| 加载时序 | `waterfall` | 加载时序 | 请求编号、资源路径、耗时毫秒 |
| 脚本开销 | `scriptcost` | 脚本开销 | 脚本路径、解析耗时、执行耗时 |
| 布局偏移 | `layout` | 布局偏移 | 偏移分数、触发元素、记录时刻 |
| 绘制事件 | `paint` | 绘制事件 | 事件类型、涉及元素、发生时刻 |
| 缓存策略 | `cache` | 缓存策略 | 资源路径、缓存命中、过期策略 |
| 预加载项 | `prefetch` | 预加载项 | 目标路径、预载策略、触发时机 |
| 字体加载 | `font` | 字体加载 | 字体名称、文件格式、加载耗时 |
| 图片加载 | `image` | 图片加载 | 图片路径、原始尺寸、压缩比 |
| 三方脚本 | `thirdparty` | 三方脚本 | 脚本来源、注入方式、加载后果 |
| DOM节点 | `dom` | DOM节点 | 节点标签、子节点数、渲染时刻 |
| 懒加载项 | `lazy` | 懒加载项 | 组件路径、可见阈值、触发滚动 |
| 摇树结果 | `tree` | 摇树结果 | 入口模块、移除导出、回收体积 |
| 性能报告 | `report` | 性能报告 | 报告标题、覆盖版本、生成时刻 |
| 性能基线 | `baseline` | 性能基线 | 基线版本、测量指标、基线数值 |
| 对比分析 | `compare` | 对比分析 | 基准剖面、目标剖面、差异比率 |

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue|tsx`，读写统一走
  `frontend/src/api/local-service.ts`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `perf-profile-desk:entries` 这一项，或调用 `resetModule(模块)`。
