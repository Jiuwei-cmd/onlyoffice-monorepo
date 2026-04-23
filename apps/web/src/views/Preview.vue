<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();
const fileId = route.params.id;
const fileData = ref<any>(null);

// 1. 获取文件详情
const fetchFile = async () => {
  const res = await axios.get(`/api/files/${fileId}`);
  fileData.value = res.data;
};

onMounted(() => {
  fetchFile();
});

// 2. 初始化 OnlyOffice
const initEditor = () => {
  if (!fileData.value) return;

  // @ts-ignore
  if (!(window as any).DocsAPI) {
    console.error("OnlyOffice API 未加载");
    return;
  }

  // @ts-ignore
  const docEditor = new (window as any).DocsAPI.DocEditor(
    "editor-placeholder",
    {
      // 文档类型：word, cell, slide
      documentType: getDocType(fileData.value.type),

      document: {
        title: fileData.value.name,
        // 这里必须是公网可访问的 URL (你的 OSS URL)
        url: fileData.value.url,
        fileType: fileData.value.type,
        key: Date.now().toString(), // 文件版本Key，修改文件内容时必须改变
      },

      editorConfig: {
        mode: "view", // 'view' 只读预览, 'edit' 可编辑
        lang: "zh-CN",
        // 回调地址：OnlyOffice 服务器保存文件后，会POST请求这个地址
        // 注意：这里必须是公网IP或域名，OnlyOffice服务器要能访问到你
        callbackUrl: "http://你的公网IP或域名:3000/api/save-callback",
      },
      width: "100%",
      height: "800px",
    },
  );
};

const getDocType = (ext: string) => {
  const word = ["doc", "docx", "odt", "txt", "pdf", "rtf"]; // OnlyOffice支持很多
  const cell = ["xls", "xlsx", "ods", "csv"];
  const slide = ["ppt", "pptx", "odp"];
  if (word.includes(ext)) return "text";
  if (cell.includes(ext)) return "spreadsheet";
  if (slide.includes(ext)) return "presentation";
  return "text";
};

// 监听数据加载完成
watch(fileData, () => {
  // 动态加载 OnlyOffice 的 API 脚本
  const script = document.createElement("script");
  // 这里的地址是你私有化部署的 OnlyOffice 地址
  script.src =
    "http://你的-onlyoffice服务器地址/web-apps/apps/api/documents/api.js";
  script.onload = initEditor;
  document.body.appendChild(script);
});
</script>

<template>
  <div id="editor-placeholder"></div>
</template>
