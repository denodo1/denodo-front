<template>
  <section class="page">
    <div class="top">
      <div>
        <h1 class="h1">Post</h1>
        <p class="sub">denodo 게시글 목록</p>
      </div>

      <div class="actions">
        <input class="input" v-model="q" placeholder="제목/내용 검색(프론트 필터)" />
        <router-link to="/write" class="btn">글쓰기</router-link>
      </div>
    </div>

    <div v-if="loading" class="state">불러오는 중...</div>
    <div v-else-if="error" class="state error">{{ error }}</div>

    <div v-else class="list">
      <PostCard v-for="p in filtered" :key="p.postId" :post="p" />
    </div>

    <PaginationBar
      v-if="!loading && !error"
      :page="page"
      :size="size"
      :total="total"
      @change="changePage"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import PostCard from "@/components/PostCard.vue";
import PaginationBar from "@/components/PaginationBar.vue";
import { getPostList } from "@/api/postApi";
import type { Post } from "@/utils/postMapper";

const loading = ref(false);
const error = ref<string | null>(null);

const posts = ref<Post[]>([]);
const page = ref(0);
const size = ref(10);
const total = ref(0);

const q = ref("");

const filtered = computed(() => {
  const keyword = q.value.trim().toLowerCase();
  if (!keyword) return posts.value;
  return posts.value.filter((p) => {
    return (
      p.postTitle.toLowerCase().includes(keyword) ||
      p.postContent.toLowerCase().includes(keyword) ||
      p.postAuthor.toLowerCase().includes(keyword)
    );
  });
});

async function fetchList() {
  loading.value = true;
  error.value = null;
  try {
    const res = await getPostList({ page: page.value, size: size.value });
    posts.value = res.posts;
    total.value = res.total;
    size.value = res.size;
    page.value = res.page;
  } catch (e: any) {
    error.value = e?.message || "목록 조회 실패";
  } finally {
    loading.value = false;
  }
}

function changePage(next: number) {
  page.value = next;
  fetchList();
}

onMounted(fetchList);
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}
.h1 {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.4px;
}
.sub {
  margin: 6px 0 0;
  color: #666;
  font-size: 13px;
}
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
}
.input {
  width: 260px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  outline: none;
}
.input:focus {
  border-color: #cfcfcf;
}
.btn {
  text-decoration: none;
  border: 1px solid #e5e5e5;
  background: #111;
  color: #fff;
  padding: 10px 14px;
  border-radius: 12px;
}
.list {
  display: grid;
  gap: 12px;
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
</style>
