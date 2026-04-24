# OnlyOffice Monorepo

这是一个集成了 **OnlyOffice** 的全栈办公协作系统，采用 **Monorepo** 架构管理。支持文档的在线预览、编辑、协作，以及基于阿里云 OSS 的文件存储。

## 🌟 项目特性

- 📁 **Monorepo 架构**：基于 pnpm 和 TurboRepo，高效管理多个应用和公共包。
- 📝 **OnlyOffice 集成**：深度集成 OnlyOffice Docs，实现 Word、Excel、PPT 的在线预览与协作编辑。
- ☁️ **OSS 存储**：集成阿里云 OSS，提供可靠的文件上传与持久化存储。
- ⚡ **现代技术栈**：前端 Vue 3 + Vite，后端 Express + TypeScript，全局类型安全。
- 🛠️ **一键开发**：支持通过 TurboRepo 同步启动前后端开发环境。

## 🏗️ 项目结构

```text
onlyoffice-monorepo/
├── apps/
│   ├── web/          # 前端应用 (Vue 3 + Vite)
│   └── server/       # 后端服务 (Express + TypeScript)
├── packages/
│   └── shared/       # 公共工具函数与类型定义
├── turbo.json        # TurboRepo 配置文件
├── package.json      # 根项目配置
└── pnpm-workspace.yaml # pnpm 工作区定义
```

## 🛠️ 技术栈

### 前端 (apps/web)
- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **状态管理/路由**: Vue Router
- **组件库**: OnlyOffice Document Editor Vue
- **通信**: Axios

### 后端 (apps/server)
- **运行环境**: Node.js
- **框架**: Express
- **语言**: TypeScript
- **数据库**: MySQL (mysql2)
- **存储**: Alibaba Cloud OSS (ali-oss)
- **中间件**: Multer (文件处理), Cors (跨域)

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd onlyoffice-monorepo
```

### 2. 安装依赖
项目推荐使用 `pnpm` 管理依赖：
```bash
pnpm install
```

### 3. 环境配置

#### 后端配置
在 `apps/server` 目录下创建 `.env` 文件，并填写相关配置：
```env
OSS_ACCESS_KEY_ID=你的AccessKeyId
OSS_ACCESS_KEY_SECRET=你的AccessKeySecret
OSS_REGION=你的OSS地域
OSS_BUCKET_NAME=你的Bucket名称
```

#### OnlyOffice 部署
确保你已经部署了 OnlyOffice Docs 服务（推荐使用 Docker）：
```bash
docker run -i -t -d -p 8080:80 --restart=always onlyoffice/documentserver
```

### 4. 启动项目
在根目录下运行以下命令，将同时启动前端和后端服务：
```bash
pnpm dev
```

- 前端地址: `http://localhost:5173`
- 后端地址: `http://localhost:3000`

## 📦 构建与部署

构建所有应用：
```bash
pnpm build
```

## 📜 许可证

[ISC License](LICENSE)
