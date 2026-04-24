<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

// 从 URL query 参数中读取文件信息
// 例：/preview?fileName=test.docx&fileUrl=https://xxx.com/test.docx&fileType=docx
const fileName = ref((route.query.fileName as string) || "");
const fileUrl = ref((route.query.fileUrl as string) || "");
const fileType = ref((route.query.fileType as string) || "");

// 初始化 OnlyOffice 编辑器
const initEditor = () => {
  if (!fileUrl.value) {
    console.error("缺少 fileUrl 参数");
    return;
  }

  // @ts-ignore
  if (!(window as any).DocsAPI) {
    console.error("OnlyOffice API 未加载");
    return;
  }

  // @ts-ignore
  new (window as any).DocsAPI.DocEditor("editor-placeholder", {
    documentType: getDocType(fileType.value),

    document: {
      title: fileName.value,
      // OSS 公网可访问的文件 URL
      url: fileUrl.value,
      fileType: fileType.value,
      key: Date.now().toString(),
    },

    editorConfig: {
      mode: "view", // 只读预览
      lang: "zh-CN",
      callbackUrl: "http://你的公网IP或域名:3000/api/save-callback",
    },
    width: "100%",
    height: "100vh",
  });
};

const getDocType = (ext: string) => {
  const word = ["doc", "docx", "odt", "txt", "pdf", "rtf"];
  const cell = ["xls", "xlsx", "ods", "csv"];
  const slide = ["ppt", "pptx", "odp"];
  if (word.includes(ext)) return "text";
  if (cell.includes(ext)) return "spreadsheet";
  if (slide.includes(ext)) return "presentation";
  return "text";
};

// 动态加载 OnlyOffice API 脚本，加载完成后初始化编辑器
onMounted(() => {
  if (!fileUrl.value) return;

  const script = document.createElement("script");
  // 替换为你实际部署的 OnlyOffice 服务器地址
  script.src = "http://你的-onlyoffice服务器地址/web-apps/apps/api/documents/api.js";
  script.onload = initEditor;
  document.body.appendChild(script);
});
</script>

<template>
  <div>
    <div v-if="!fileUrl" style="padding: 20px; color: red">
      缺少预览参数，请从文件列表页点击【预览】按钮打开。
    </div>
    <!-- OnlyOffice 编辑器挂载点 -->
    <div id="editor-placeholder" style="width: 100%; height: 100vh" />
  </div>
</template>
