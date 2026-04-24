import express from "express";
import multer from "multer";
import OSS from "ali-oss";
import { db } from "../db/index"; // 引入db

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // 临时存储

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
  if (!req.file) return res.status(400).send("No file uploaded.");

  const file = req.file;
  // 这里的 originalname 可能需要处理中文编码问题，简单起见直接用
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

export default router;
