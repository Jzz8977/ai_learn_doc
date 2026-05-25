import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "前端学AI",
  description: "前端学习AI文档",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: '学习资源', link: '/resources' },
      { text: '面试题', link: '/interview' },
      { text: '项目实战', link: '/rag-agent' }
    ],

    sidebar: [
      {
        text: '学习资源',
        items: [
          { text: 'LangChain / RAG / LangGraph', link: '/resources' },
          { text: 'AI Agent 面试题', link: '/interview' }
        ]
      },
      {
        text: '项目实战',
        items: [
          { text: 'RAGAgent 知识库问答（RAG）', link: '/rag-agent' },
          { text: 'LangGraph 内容生产流水线', link: '/langgraph-pipeline' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
