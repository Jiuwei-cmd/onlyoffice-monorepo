<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

interface FileItem {
  id: number;
  name: string;
  url: string;
  type: string;
}

const router = useRouter();
const files = ref<FileItem[]>([]);
const selectedFile = ref<File | null>(null);
const isUploading = ref(false);

// 获取文件列表
const fetchFiles = async () => {
  const res = await axios.get("http://localhost:3000/api/files");
  files.value = res.data;
};

// 处理文件选择
const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files) {
    selectedFile.value = target.files[0];
  }
};

// 上传文件
const uploadFile = async () => {
  if (!selectedFile.value) return;

  isUploading.value = true;
  const formData = new FormData();
  formData.append("file", selectedFile.value);

  try {
    await axios.post("http://localhost:3000/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    alert("上传成功");
    fetchFiles();
  } catch (error) {
    console.error(error);
    alert("上传失败");
  } finally {
    isUploading.value = false;
  }
};

// 打开预览 —— 新窗口，通过 query 参数传递文件名和文件 URL
const previewFile = (file: FileItem) => {
  const url = router.resolve({
    path: "/preview",
    query: {
      fileName: file.name,
      fileUrl: file.url,
      fileType: file.type,
    },
  }).href;

  window.open(url, "_blank");
};

onMounted(() => {
  fetchFiles();
});
</script>

<template>
  <div style="padding: 20px">
    <h1>OnlyOffice 文件预览系统</h1>

    <!-- 上传区域 -->
    <div style="margin-bottom: 20px; border: 1px solid #ccc; padding: 10px">
      <input type="file" @change="onFileChange" />
      <button @click="uploadFile" :disabled="isUploading">
        {{ isUploading ? "上传中..." : "上传文件" }}
      </button>
    </div>

    <!-- 文件列表 -->
    <ul v-if="files.length > 0">
      <li
        v-for="file in files"
        :key="file.id"
        style="margin: 8px 0; padding: 8px; border: 1px solid #eee"
      >
        <span>{{ file.name }}</span>
        <button @click="previewFile(file)" style="margin-left: 10px">
          预览
        </button>
        <a :href="file.url" target="_blank" style="margin-left: 10px">下载</a>
      </li>
    </ul>
    <div v-else style="color: #999">暂无文件，请上传。</div>
  </div>
</template>
