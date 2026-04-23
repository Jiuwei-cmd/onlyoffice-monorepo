import mysql from "mysql2/promise"; // 引入 promise 版本

// 1. 创建连接池配置
// 使用连接池而不是单一连接，是为了应对高并发，防止连接泄露
const pool = mysql.createPool({
  host: "localhost", // 数据库地址
  user: "root", // 数据库用户名
  password: "1234", // 数据库密码
  database: "onlyoffice_monorepo", // 刚才创建的数据库名
  port: 3306, // 端口
  waitForConnections: true,
  connectionLimit: 10, // 最大连接数
  queueLimit: 0,
});

export const query = async (sql: string, params?: any[]) => {
  const [results] = await pool.execute(sql, params);
  return results;
};

// 2. 测试连接（可选，启动时运行一次）
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ 数据库连接成功！");
    connection.release();
  } catch (err) {
    console.error("❌ 数据库连接失败:", err);
  }
}
testConnection();

// 3. 导出 pool
// 注意：这里直接导出 pool，因为 pool 本身就有 .execute() 和 .query() 方法
// 这样在其他文件里 import 进来就能直接用
export const db = pool;
