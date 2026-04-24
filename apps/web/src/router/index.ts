import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Preview from "../views/Preview.vue";

const routes = [
  {
    path: "/",
    component: Home,
  },
  {
    // 预览页：通过 query 参数接收 fileName、fileUrl、fileType
    path: "/preview",
    component: Preview,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
