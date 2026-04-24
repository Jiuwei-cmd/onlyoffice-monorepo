<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

// 从 URL query 参数中读取文件信息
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
  new DocsAPI.DocEditor("editor-placeholder", {
    documentType: getDocType(fileType.value),

    document: {
      title: fileName.value,
      url: fileUrl.value,
      fileType: fileType.value,
      key: Date.now().toString(),
    },

    editorConfig: {
      mode: "view",
      lang: "zh-CN",
      callbackUrl: "http://localhost:3000/api/save-callback",
      customization: {
        autosave: false,
        chat: false,          // 关闭聊天/协作面板
        comments: false,      // 关闭评论
        help: false,          // 关闭帮助
        hideRightMenu: true,  // 隐藏右侧菜单
        toolbar: true,
      },
    },
    width: "100%",
    height: "100%",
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
  script.src = "http://localhost:8080/web-apps/apps/api/documents/api.js";
  script.onload = initEditor;
  document.body.appendChild(script);
});
</script>

<template>
  <!-- 全屏容器，撑满整个视口 -->
  <div v-if="!fileUrl" style="padding: 20px; color: red">
    缺少预览参数，请从文件列表页点击【预览】按钮打开。
  </div>
  <div
    v-else
    style="position: fixed; inset: 0; width: 100%; height: 100%;"
  >
    <div id="editor-placeholder" style="width: 100%; height: 100%" />
  </div>
</template>
