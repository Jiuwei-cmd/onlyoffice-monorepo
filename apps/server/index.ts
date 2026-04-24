import "dotenv/config"; // ✅ 必须放在最第一行！用于加载 .env 文件
import express from "express";
import cors from "cors";
import fileRouter from "./routes/file"; // 1. 引入刚才写的路由文件

const app = express();
const PORT = 3000;

// --- 中间件 ---

// 2. 处理跨域 (前端通常是 5173 或 3001，后端是 3000，必须开跨域)
app.use(cors());

// 3. 解析 JSON 请求体
app.use(express.json());

// --- 路由注册 ---

// 4. 注册路由
// 意思是：所有以 /api 开头的请求，都交给 fileRouter 处理
app.use("/api", fileRouter);

// --- 启动服务器 ---

app.listen(PORT, () => {
  console.log(`🚀 服务器正在运行: http://localhost:${PORT}`);
});
