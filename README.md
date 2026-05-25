# 前端学 AI

> 从 0 到 1 掌握 AI 应用开发 —— LangChain · RAG · LangGraph · Agent

一个面向前端 / 全栈工程师的 AI 应用开发学习文档站，汇总了学习资源、高频面试题与实战项目拆解。基于 [VitePress](https://vitepress.dev/) 构建。

## ✨ 内容

| 板块 | 说明 | 页面 |
| --- | --- | --- |
| 📚 学习资源 | LangChain / RAG / LangGraph 的文档、视频、网盘课程与开源教程合集 | `docs/resources.md` |
| 💼 AI 面试题 | AI Agent 高频面试题（含答案 + 八股 + 实操），持续更新 | `docs/interview.md` |
| 🔎 RAGAgent | 基于 FastAPI + LangChain + Qdrant + 通义千问 的 RAG 知识库项目，知识点 & 面试题 | `docs/rag-agent.md` |
| 🕸️ LangGraph 流水线 | 内容生产流水线项目，StateGraph / interrupt / Multi-Agent 知识点 & 面试题 | `docs/langgraph-pipeline.md` |

## 🛠️ 技术栈

- **框架**：VitePress 1.x（基于 Vite + Vue）
- **运行环境**：Node.js 18+（当前使用 v22）
- **自定义主题**：紫粉渐变风格，见 `docs/.vitepress/theme/`

## 🚀 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（热更新，默认 http://localhost:5173）
npm run docs:dev

# 构建静态产物（输出到 docs/.vitepress/dist）
npm run docs:build

# 本地预览构建产物
npm run docs:preview
```

## 📁 项目结构

```
ai-doc/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts        # 站点配置：标题、导航、侧边栏
│   │   └── theme/            # 自定义主题
│   │       ├── index.ts
│   │       └── custom.css    # 渐变品牌色、Hero 动画、卡片效果
│   ├── index.md              # 首页（Hero + 功能卡片）
│   ├── resources.md          # 学习资源
│   ├── interview.md          # AI Agent 面试题
│   ├── rag-agent.md          # RAGAgent 项目知识点
│   └── langgraph-pipeline.md # LangGraph 流水线知识点
├── package.json
└── README.md
```

## ✏️ 如何新增内容

1. 在 `docs/` 下新建 `xxx.md`；
2. 在 `docs/.vitepress/config.mts` 的 `nav` 和 `sidebar` 中加入对应链接；
3. `npm run docs:dev` 预览效果。

## 🌐 部署

VitePress 构建产物是纯静态文件，部署即「构建 → 把 `docs/.vitepress/dist` 交给 Web 服务器」。

### 云服务器 + Nginx

```bash
# 1. 本地构建
npm run docs:build

# 2. 上传产物到服务器
rsync -avz --delete docs/.vitepress/dist/ user@server:/var/www/ai-doc/
```

```nginx
# 3. Nginx 配置
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/ai-doc;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ /404.html;
    }
}
```

> ⚠️ 若部署在子路径（如 `https://example.com/ai-doc/`），需在 `docs/.vitepress/config.mts` 中设置 `base: '/ai-doc/'`，否则资源会 404。

### 托管平台

也可直接挂 Vercel / Netlify / GitHub Pages / Cloudflare Pages：构建命令 `npm run docs:build`，输出目录 `docs/.vitepress/dist`。

## 📄 License

ISC
