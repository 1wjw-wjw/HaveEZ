# 吃什么鸭 - 智能餐食推荐系统 🍽️

“今天吃什么？” 是一个每天都会困扰许多人的世界级难题。**“吃什么鸭”** 致力于帮你解决这个日常烦恼。通过管理个人的专属餐食库，你可以使用“随机抽取”或者让接入了 DeepSeek 模型的“AI 智能推荐”来决定你的每一餐！

## 🌟 核心功能

*   **🔐 完整的用户系统**：基于 Supabase Auth 的注册、登录，数据云端同步，安全可靠。
*   **🍱 专属餐食库管理**：
    *   自由添加你喜欢的餐食。
    *   支持分类（早餐、午餐、晚餐）。
    *   支持添加图片和描述。
*   **🎲 随机选餐轮盘**：选择困难症福音，一键随机抽取今天吃什么，附带趣味抽奖动画。
*   **✨ AI 智能推荐**：接入 DeepSeek API，根据你的餐食库和当前想吃的口味（如“清淡点”、“想吃面”），为你量身定制推荐餐食，并提供推荐理由和营养分析。
*   **📊 个人统计面板**：在个人中心查看你的餐食统计数据。

## 🛠️ 技术栈

本项目是一个现代化的全栈 Web 应用，采用了以下技术栈：

### 前端 (Frontend)
*   **框架**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **构建工具**: [Vite](https://vitejs.dev/)
*   **路由**: [React Router v7](https://reactrouter.com/)
*   **状态管理**: [Zustand](https://zustand-demo.pmnd.rs/)
*   **样式**: [Tailwind CSS](https://tailwindcss.com/)
*   **图标**: [Lucide React](https://lucide.dev/)

### 后端 (Backend & API)
*   **框架**: [Express](https://expressjs.com/) (Node.js)
*   **AI 引擎**: [DeepSeek API](https://platform.deepseek.com/) (兼容 OpenAI SDK)
*   **BaaS / 数据库**: [Supabase](https://supabase.com/) (PostgreSQL + Auth + RLS 权限控制)

## 🚀 本地开发与运行

### 1. 克隆项目并安装依赖

```bash
# 安装所有依赖（包含前端和后端代理服务器）
npm install
```

### 2. 配置环境变量

在项目根目录下创建一个 `.env` 文件，并填入以下配置：

```env
# Supabase 配置 (必填，在 Supabase Project Settings -> API 中获取)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

# DeepSeek AI API 密钥 (必填)
DEEPSEEK_API_KEY=your_deepseek_api_key
```

### 3. 初始化数据库

项目依赖 Supabase 数据库。请在 Supabase 的 SQL Editor 中执行 `supabase/migrations/init.sql` 文件中的 SQL 语句，以创建所需的表（`meals` 和 `recommendation_history`）并配置 RLS 安全策略。

*(注：开发过程中，如果遇到登录时提示 "Email not confirmed"，请在 Supabase 的 Authentication -> Providers -> Email 中关闭 "Confirm email" 选项以方便测试。)*

### 4. 启动开发服务器

```bash
# 这个命令会同时启动 Vite 前端和 Express 后端 API
npm run dev
```

启动成功后，浏览器访问 `http://localhost:5173/` 即可体验。

## 📦 部署指南

本项目推荐使用 **Vercel** 进行部署。由于项目包含一个处理 AI API 的 Express 后端（位于 `/api` 目录），Vercel 的 Serverless Functions 会自动将其识别并转换为 Serverless 接口。

1.  将代码推送到 GitHub 仓库。
2.  在 Vercel 中导入该仓库。
3.  在 Vercel 的 **Environment Variables** 设置中，添加您在本地 `.env` 文件中的所有环境变量。
4.  点击 Deploy 等待构建完成即可。

## 📄 许可证

MIT License
