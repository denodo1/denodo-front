<template>
  <article class="card" @click="goDetail">
    <div class="meta">
      <span class="author">{{ post.postAuthor }}</span>
      <span class="dot">•</span>
      <span class="date">{{ dateText }}</span>
    </div>

    <h2 class="title">{{ post.postTitle }}</h2>
    <p class="excerpt">{{ excerpt }}</p>
  </article>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import type { Post } from "@/utils/postMapper";
import { formatDate } from "@/utils/postMapper";

const props = defineProps<{ post: Post }>();
const router = useRouter();

const dateText = computed(() => formatDate(props.post.createDate));
const excerpt = computed(() => {
  const text = (props.post.postContent || "").replace(/\s+/g, " ").trim();
  return text.length > 120 ? text.slice(0, 120) + "..." : text;
});

function goDetail() {
  router.push(`/edit/${props.post.postId}`);
}
</script>

<style scoped>
.card {
  border: 1px solid #eee;
  border-radius: 18px;
  background: #fff;
  padding: 16px;
  cursor: pointer;
  transition: transform 0.05s ease, box-shadow 0.15s ease;
}
.card:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.06);
}
.meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
}
.title {
  margin: 0 0 10px;
  font-size: 18px;
  letter-spacing: -0.2px;
  color: #111;
}
.excerpt {
  margin: 0;
  color: #444;
  font-size: 13px;
  line-height: 1.6;
}
.dot {
  opacity: 0.6;
}
.author {
  font-weight: 700;
  color: #333;
}
</style>
