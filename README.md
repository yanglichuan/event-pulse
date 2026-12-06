# PULSE OBSERVATORY // 全球发布会与演唱会实时倒计时观测站

> **让时间与事件拥有直观的视觉感知**：聚合全球 AI 发布会、科技盛会、顶级演唱会与游戏盛典，以瑞士精密观测台式界面实时呈现「**谁在发布 · 还有多久 · 发什么内容 · 消息从哪来**」。

![PULSE Observatory 主观测台](docs/screenshots/dashboard-hero.png)

---

## 核心特性

- **焦点倒计时主控台 (Hero Spotlight)**：高对比度等宽数字 (`tabular-nums`) 精确到秒级跳动，同时展示主办方、核心发布看点、等待进度条（官宣 → 开启）与本地时区自动换算。
- **180 天时间地平线雷达 (Horizon Radar)**：将未来半年内所有发布会与演唱会按时间距离映射到同一条可视轴线上，一眼感知事件疏密与临近节奏，点击任意节点即刻切换焦点。
- **官方信源与可信度区分**：每条事件均附带可点击的官方来源链接，并明确区分 **`官方已确认日程`** 与 **`路线图预测窗口`**（例如 OpenAI 2027 H1 路线图窗口）。
- **多视图自由切换**：
  - **卡片视图 (Grid)**：紧凑直观的实时倒计时矩阵，支持按分类（AI 发布会 / 科技盛会 / 演唱会 / 游戏与盛典）与关键词即时检索。
  - **时间轴视图 (Timeline)**：按月份自动分组，突出相对时间距离（如 `4 天后`、`31 天后`），把握全年发布节奏。
  - **沉浸全屏大屏 (Focus Mode)**：极简无干扰全屏倒计时，适合发布会开播前或演唱会抢票前放在副屏常驻。
- **实用效率工具**：
  - 一键导出标准 RFC 5545 **`.ics` 日历文件**（兼容 Apple Calendar / Google Calendar / Outlook）。
  - 一键复制倒计时简报文案，便于分享给团队或社群。
  - **自定义倒计时**：自由添加任意发布会、开票日或上线计划，内置严格输入校验与 URL 安全过滤，自动持久化至浏览器 `localStorage`。

---

## 界面预览

### 1. 主观测台（焦点大屏 + 180 天时间雷达 + 卡片矩阵）
![主观测台](docs/screenshots/dashboard-hero.png)

### 2. 时间轴视图（按月归类 + 相对距离感知）
![时间轴视图](docs/screenshots/timeline-view.png)

### 3. 沉浸全屏大屏模式（Focus Mode · 按 ESC 退出）
![沉浸大屏模式](docs/screenshots/focus-mode.png)

---

## 内置精选事件与信息来源（2026.12 – 2027.05）

| 事件名称 | 分类 | 时间 (当地/UTC) | 核心看点 / 发布内容 | 状态 | 官方来源 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **The Game Awards 2026** | 游戏与盛典 | `2026-12-10 16:30 PST` | 年度最佳游戏揭晓、2027 3A 新作全球首曝 | 官方确认 | [thegameawards.com](https://thegameawards.com) |
| **Samsung "The First Look" 2027** | 科技盛会 | `2027-01-04 19:00 PST` | 2027 AI 电视矩阵、Micro LED、全屋智能 | 官方确认 | [news.samsung.com](https://news.samsung.com) |
| **CES 2027 国际消费电子展** | 科技盛会 | `2027-01-06 09:00 PST` | 60 周年盛会、AI 硬件终端、人形机器人 | 官方确认 | [ces.tech](https://www.ces.tech) |
| **周杰伦「嘉年华 II」新加坡站** | 演唱会 | `2027-01-08 19:30 SGT` | 「一城一主题」全新机甲舞美，国家体育场连演三场 | 官方确认 | [ticketmaster.sg](https://ticketmaster.sg) |
| **OpenAI 2027 H1 路线图发布窗口** | AI 发布会 | `2027-02-18 10:00 PST` | GPT-6.x 演进、Dots 常驻智能体生态与后量子加密迁移 | 路线图窗口 | [openai.com/news](https://openai.com/news) |
| **MWC 2027 世界移动通信大会** | 科技盛会 | `2027-03-01 09:00 CET` | 全球旗舰手机海外首发、6G 与端侧 AI 芯片 | 官方确认 | [mwcbarcelona.com](https://www.mwcbarcelona.com) |
| **NVIDIA GTC 2027** | AI 发布会 | `2027-03-15 09:00 PDT` | 黄仁勋 Keynote、下一代算力芯片与物理 AI 平台 | 官方确认 | [nvidia.com/gtc](https://www.nvidia.com/gtc) |
| **Coachella 2027 (Weekend 1)** | 演唱会 / 音乐节 | `2027-04-09 12:00 PDT` | Dua Lipa / Tame Impala / SZA 领衔，Madonna 特别舞台 | 官方确认 | [coachella.com](https://www.coachella.com) |
| **Bruno Mars「The Romantic Tour」新加坡站** | 演唱会 | `2027-04-13 20:00 SGT` | 新专辑全球体育场巡演，新加坡连演四晚 | 官方确认 | [brunomars.com/tour](https://www.brunomars.com/tour) |
| **GITEX AI Asia 2027** | AI 发布会 | `2027-05-26 09:00 SGT` | 亚太企业级 AI 基础设施与前沿模型峰会 | 官方确认 | [gitexasia.com](https://www.gitexasia.com) |

---

## 快速开始

### 环境要求
- Node.js `>= 18.0.0`
- npm `>= 9.0.0`

### 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 运行单元测试与类型检查
npm run typecheck
npm test

# 4. 构建生产产物
npm run build
npm run preview
```

---

## 项目结构

```text
event-pulse/
├── docs/screenshots/          # 应用实机截图
├── public/favicon.svg         # 矢量站点图标
├── src/
│   ├── components/
│   │   ├── TelemetryHeader.tsx # 顶部遥测栏（实时本地/UTC 时钟与临近提醒）
│   │   ├── HeroSpotlight.tsx   # 焦点倒计时主控台 + .ics 导出 + 分享
│   │   ├── HorizonRadar.tsx    # 180 天时间地平线雷达
│   │   ├── FilterToolbar.tsx   # 分类筛选、关键词搜索与视图切换
│   │   ├── EventCard.tsx       # 实时倒计时卡片
│   │   ├── TimelineView.tsx    # 按月分组时间轴视图
│   │   ├── FocusOverlay.tsx    # 沉浸式全屏大屏倒计时
│   │   └── AddEventModal.tsx   # 自定义事件表单与校验
│   ├── data/events.ts          # 官方精选发布会与演唱会数据源
│   ├── hooks/                  # useNow (秒级防漂移时钟) / useEvents
│   ├── styles/index.css        # 瑞士观测台暗色设计系统
│   ├── types/event.ts          # TypeScript 领域模型定义
│   └── utils/                  # time / ics / validation / storage 纯函数模块
└── tests/                      # Vitest 单元测试套件
```

---

## 部署说明

本项目为纯静态前端构建产物（`dist/`），可直接一键部署至任意静态托管平台：

- **Vercel**：导入仓库后自动识别 Vite 框架，构建命令 `npm run build`，输出目录 `dist`。
- **Cloudflare Pages**：连接 GitHub 仓库，构建命令 `npm run build`，输出目录 `dist`。
- **GitHub Pages**：将 `dist/` 目录发布至 `gh-pages` 分支即可。

## License

MIT
