# AI 简历优化器

基于 AI 的简历分析与优化工具，帮助你提升 ATS（申请人跟踪系统）通过率，获得理想工作机会。

## 功能

- **ATS 智能评分** — 从格式规范、内容完整、量化成果、关键词匹配、语言表达五个维度综合打分
- **优缺点分析** — 客观评价简历的优势和不足
- **逐段优化** — 对个人简介、工作经历、技能等模块提供优化后的版本和优化说明
- **关键词推荐** — 根据目标岗位推荐应包含的关键词
- **岗位匹配优化** — 输入目标岗位 JD，AI 针对性优化简历

## 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **AI**: OpenRouter API (默认使用 Google Gemini 2.0 Flash)
- **部署**: Vercel

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

复制 `.env.example` 为 `.env.local` 并填入你的 OpenRouter API Key：

```bash
cp .env.example .env.local
```

然后在 `.env.local` 中设置：

```
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
```

> 获取 API Key: [openrouter.ai/keys](https://openrouter.ai/keys)

### 3. 启动开发服务器

```bash
npm run dev
```google\gemini-2.0-flash-001

打开 [http://localhost:3000](http://localhost:3000) 即可使用。

### 4. 生产构建

```bash
npm run build
npm start
```

## 项目结构

```
ai-resume-optimizer/
├── app/
│   ├── api/
│   │   ├── analyze/       # ATS 分析 API
│   │   └── optimize/      # 简历优化 API
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 主页
│   └── globals.css        # 全局样式
├── components/
│   ├── HeroSection.tsx    # 顶部横幅
│   ├── ResumeInput.tsx    # 简历/岗位输入区
│   ├── FileUpload.tsx     # 文件上传组件
│   ├── AnalysisPanel.tsx  # 分析结果面板
│   └── OptimizationPanel.tsx  # 优化结果面板
├── lib/
│   ├── ai.ts              # OpenRouter API 客户端
│   ├── prompts.ts         # AI 提示词模板
│   ├── resumeParser.ts    # 简历解析工具
│   └── types.ts           # TypeScript 类型定义
└── .env.example           # 环境变量模板
```

## 可用模型

默认使用 `google/gemini-2.0-flash-001`（速度快、成本低、效果好）。

你可以在 `lib/ai.ts` 中修改 `DEFAULT_MODEL` 来切换模型，例如：

- `anthropic/claude-sonnet-4-20250514` — 更强的推理能力
- `meta-llama/llama-4-scout-17b-16e-instruct` — 性价比之选
- `openai/gpt-oss-120b` — OpenAI 模型

## 部署

### Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 在 Vercel 项目设置中添加环境变量 `OPENROUTER_API_KEY`
4. 一键部署

### 其他平台

支持任何可以运行 Next.js 的平台（Railway, Fly.io, AWS 等），只需配置 `OPENROUTER_API_KEY` 环境变量。

## 商业模式

未来可 monetize 的方向：

- **Freemium**: 基础分析免费，深度优化 $4.99/次
- **订阅制**: Pro 版 $9.99/月，无限次优化
- **按次付费**: 单次优化 $1.99
- **企业版**: 团队招聘工具，按席位收费

## License

MIT
