<template>
  <section class="page">
    <div class="back">
      <router-link to="/post" class="link">← 목록</router-link>
    </div>

    <div v-if="loading" class="state">불러오는 중...</div>
    <div v-else-if="error" class="state error">{{ error }}</div>

    <article v-else class="card">
      <div class="meta">
        <span class="author">{{ post?.postAuthor }}</span>
        <span class="dot">•</span>
        <span class="date">{{ dateText }}</span>
      </div>

      <h1 class="title">{{ post?.postTitle }}</h1>

      <div class="content">
        <pre class="pre">{{ post?.postContent }}</pre>
      </div>

      <div class="actions">
        <router-link :to="`/edit/${id}`" class="btn">수정</router-link>
        <button class="btn danger" @click="onRemove">삭제</button>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { getPost, removePost } from "@/api/postApi";
import type { Post } from "@/utils/postMapper";
import { formatDate } from "@/utils/postMapper";

const props = defineProps<{ id: string }>();
const id = Number(props.id);

const router = useRouter();
const loading = ref(false);
const error = ref<string | null>(null);
const post = ref<Post | null>(null);

const dateText = computed(() => (post.value ? formatDate(post.value.createDate) : ""));

async function fetchDetail() {
  loading.value = true;
  error.value = null;
  try {
    post.value = await getPost(id);
  } catch (e: any) {
    error.value = e?.message || "상세 조회 실패";
  } finally {
    loading.value = false;
  }
}

async function onRemove() {
  const ok = confirm("정말 삭제할까요?");
  if (!ok) return;

  try {
    await removePost(id);
    alert("삭제 완료");
    router.push("/post");
  } catch (e: any) {
    alert(e?.message || "삭제 실패");
  }
}

onMounted(fetchDetail);
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.back .link {
  text-decoration: none;
  color: #333;
}
.card {
  border: 1px solid #eee;
  border-radius: 18px;
  background: #fff;
  padding: 18px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
}
.title {
  margin: 10px 0 14px;
  font-size: 26px;
  letter-spacing: -0.4px;
}
.content {
  border-top: 1px solid #f2f2f2;
  padding-top: 14px;
}
.pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: ui-sans-serif, system-ui;
  line-height: 1.7;
  color: #222;
}
.actions {
  display: flex;
  gap: 10px;
  margin-top: 18px;
  justify-content: flex-end;
}
.btn {
  border: 1px solid #e5e5e5;
  background: #fff;
  padding: 10px 14px;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  color: #111;
}
.danger {
  border-color: #ffd7d7;
  background: #fff5f5;
  color: #b40000;
}
.state {
  padding: 18px;
  border-radius: 16px;
  border: 1px solid #eee;
  background: #fff;
  color: #444;
}
.error {
  border-color: #ffd7d7;
  background: #fff5f5;
  color: #b40000;
}
.author {
  font-weight: 800;
  color: #333;
}
.dot {
  opacity: 0.6;
}
</style>
