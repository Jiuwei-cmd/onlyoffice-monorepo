import express from "express";
import multer from "multer";
import OSS from "ali-oss";
import { db } from "../db/index"; // 引入db

const router = express.Router();
// multer 默认用 latin1 解析文件名，需指定 utf8 以正确处理中文
const upload = multer({
  dest: "uploads/",
  fileFilter: (_req, _file, cb) => {
    // 修复 busboy 对非 ASCII 文件名的编码问题
    _file.originalname = Buffer.from(_file.originalname, "latin1").toString("utf8");
    cb(null, true);
  },
});

// 初始化 OSS 客户端
const client = new OSS({
  region: process.env.OSS_REGION, // e.g., 'oss-cn-hangzhou'
  accessKeyId: process.env.OSS_ACCESS_KEY_ID!,
  accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET!,
  bucket: process.env.OSS_BUCKET_NAME,
});

// POST /api/upload
// 使用 multer 处理 multipart/form-data
router.post("/upload", upload.single("file"), async (req, res) => {
  // console.log("req.file: ", req.file);
  if (!req.file) return res.status(400).send("No file uploaded.");

  const file = req.file;
  const objectKey = `docs/${Date.now()}_${file.originalname}`;

  try {
    // 1. 上传到阿里云 OSS
    const result = await client.put(objectKey, file.path);

    // result.url 就是文件的公网访问地址
    const fileUrl = result.url;

    // 2. 存入 MySQL
    const [insertResult] = await db.execute(
      "INSERT INTO files (name, url, type) VALUES (?, ?, ?)",
      [file.originalname, fileUrl, file.originalname.split(".").pop() || ""],
    );

    // 3. 返回成功信息
    res.json({
      message: "上传成功",
      fileId: (insertResult as any).insertId,
      fileName: file.originalname,
      url: fileUrl,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("上传失败");
  }
});

// GET /api/files — 查询所有文件列表
router.get("/files", async (_req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, name, url, type FROM files ORDER BY id DESC",
    );
    res.json(rows);
  } catch (error) {
    console.error("[查询文件列表错误]", error);
    res.status(500).json({ message: "查询失败" });
  }
});

export default router;
