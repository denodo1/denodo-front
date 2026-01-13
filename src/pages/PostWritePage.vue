<template>
  <section class="page">
    <h1 class="h1">Write</h1>

    <div class="card">
      <label class="label">제목</label>
      <input class="input" v-model="postTitle" placeholder="게시글 제목" />

      <label class="label">작성자</label>
      <input class="input" v-model="postAuthor" placeholder="SYSTEM / admin / ..." />

      <label class="label">내용</label>
      <textarea class="textarea" v-model="postContent" placeholder="내용을 입력하세요"></textarea>

      <div class="actions">
        <router-link to="/post" class="btn">취소</router-link>
        <button class="btn primary" :disabled="saving" @click="onSave">
          {{ saving ? "저장 중..." : "등록" }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { createPost } from "@/api/postApi";

const router = useRouter();

const postTitle = ref("");
const postAuthor = ref("SYSTEM");
const postContent = ref("");
const saving = ref(false);

async function onSave() {
  if (!postTitle.value.trim()) return alert("제목을 입력하세요");
  if (!postAuthor.value.trim()) return alert("작성자를 입력하세요");
  if (!postContent.value.trim()) return alert("내용을 입력하세요");

  saving.value = true;
  try {
    await createPost({
      postTitle: postTitle.value,
      postContent: postContent.value,
      postAuthor: postAuthor.value,
    });
    alert("등록 완료");
    router.push("/post");
  } catch (e: any) {
    alert(e?.message || "등록 실패");
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 12px; }
.h1 { margin: 0; font-size: 26px; letter-spacing: -0.4px; }
.card {
  border: 1px solid #eee;
  border-radius: 18px;
  background: #fff;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.label { font-size: 13px; color: #444; font-weight: 800; margin-top: 6px; }
.input {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  outline: none;
}
.textarea {
  min-height: 220px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  outline: none;
  resize: vertical;
  font-family: ui-sans-serif, system-ui;
}
.actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; }
.btn {
  border: 1px solid #e5e5e5;
  background: #fff;
  padding: 10px 14px;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  color: #111;
}
.primary {
  background: #111;
  color: #fff;
  border-color: #111;
}
.primary:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
