# Next.js Ollama Chatbox

一個使用 Next.js + TypeScript + Tailwind CSS 構建的 Ollama 聊天界面。

## 功能特色

- 🤖 連接本地 Ollama AI 模型
- 💬 即時聊天界面
- 🔄 模型選擇下拉選單
- 🌙 深色模式支援
- ⚡ Server Actions 處理 API 請求

## 前置需求

1. 安裝 [Ollama](https://ollama.com/) 並在本機運行
2. 確保 Ollama 服務在 `http://localhost:11434` 可存取

## 開發環境啟動

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
# 或
bun dev
```

開啟 [http://localhost:3000](http://localhost:3000) 開始使用。

## 專案結構

```
app/
├── actions/
│   └── chat.ts          # Server Actions (getModels, chat)
├── page.tsx             # 聊天界面
├── layout.tsx           # 根布局
└── globals.css          # 全域樣式
```

## 技術堆疊

- **框架**: [Next.js 16](https://nextjs.org/) (App Router)
- **語言**: TypeScript
- **樣式**: Tailwind CSS 4
- **套件**: ollama

## 部署

此專案可部署至 [Vercel](https://vercel.com/new) 或其他支援 Next.js 的平台。

> **注意**: 部署後仍需連接至運行中的 Ollama 實例。

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
