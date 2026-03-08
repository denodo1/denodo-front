import { createRouter, createWebHistory } from "vue-router";

import IndexPage from "@/pages/IndexPage.vue";
import PostListPage from "@/pages/PostListPage.vue";
import PostWritePage from "@/pages/PostWritePage.vue";
import PostEditPage from "@/pages/PostEditPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: IndexPage },
    { path: "/post", component: PostListPage },
    { path: "/write", component: PostWritePage },
    { path: "/edit/:id", component: PostEditPage, props: true },
  ],
});

export default router;
