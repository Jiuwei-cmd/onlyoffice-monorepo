<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";

interface FileItem {
  id: number;
  name: string;
  url: string;
  type: string;
}

const files = ref<FileItem[]>([]);
const selectedFile = ref<File | null>(null);
const isUploading = ref(false);

// 获取文件列表
const fetchFiles = async () => {
  const res = await axios.get("http://localhost:3000/api/files"); // 你需要写一个简单的查询接口
  files.value = res.data;
};

// 处理文件选择
const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files) {
    selectedFile.value = target.files[0];
    console.log(selectedFile.value);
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
    fetchFiles(); // 刷新列表
  } catch (error) {
    console.error(error);
    alert("上传失败");
  } finally {
    isUploading.value = false;
  }
};

// 打开预览
const previewFile = (file: FileItem) => {
  // 跳转到预览页面，并传递文件ID
  window.open(`/preview/${file.id}`);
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
      <li v-for="file in files" :key="file.id" style="margin: 8px 0; padding: 8px; border: 1px solid #eee">
        <span>{{ file.name }}</span>
        <button @click="previewFile(file)" style="margin-left: 10px;">预览</button>
        <a :href="file.url" target="_blank" style="margin-left: 10px;">下载</a>
      </li>
    </ul>
    <div v-else style="color: #999;">暂无文件，请上传。</div>
  </div>
</template>
