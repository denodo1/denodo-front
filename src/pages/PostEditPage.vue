<template>
  <section class="page">
    <h1 class="h1">Edit</h1>

    <div v-if="loading" class="state">불러오는 중...</div>
    <div v-else-if="error" class="state error">{{ error }}</div>

    <div v-else class="card">
      <label class="label">제목</label>
      <input class="input" v-model="postTitle" />

      <label class="label">내용</label>
      <textarea class="textarea" v-model="postContent"></textarea>

      <!-- 2-step 업로더 -->
      <FileUploader v-model="uploadedFiles" />

      <div class="actions">
        <router-link to="/post" class="btn">취소</router-link>
        <button class="btn primary" :disabled="saving" @click="onSave">
          {{ saving ? "저장 중..." : "수정" }}
        </button>
        <button class="btn danger" @click="onRemove">삭제</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import FileUploader from "@/components/FileUploader.vue";
import { getPost, modifyPost, removePost } from "@/api/postApi";

type Uploaded = { fileId: number; url: string; originalFileName?: string };

const props = defineProps<{ id: string }>();
const id = Number(props.id);

const router = useRouter();
const loading = ref(false);
const saving = ref(false);
const error = ref<string | null>(null);

const postTitle = ref("");
const postContent = ref("");

// 업로드된 파일(새로 추가된 파일들 + (있다면) 기존 파일들)
const uploadedFiles = ref<Uploaded[]>([]);

const fileIdList = computed(() => uploadedFiles.value.map((f) => f.fileId));

async function fetchDetail() {
  loading.value = true;
  error.value = null;
  try {
    const p = await getPost(id);

    postTitle.value = p.postTitle;
    postContent.value = p.postContent;

    // (선택) 서버에서 attachments를 내려주면 여기서 세팅
    // 예: p.files = [{fileId, url}]
    uploadedFiles.value = (p.files ?? []).map((f: any) => ({
      fileId: Number(f.fileId),
      url: String(f.url),   // "/uploads/2026/01/xxx.png" 형태
      originName: f.originName,
      saveName: f.saveName,
      fileSize: f.fileSize,
    }));
  } catch (e: any) {
    error.value = e?.message || "불러오기 실패";
  } finally {
    loading.value = false;
  }
}

async function onSave() {
  if (!postTitle.value.trim()) return alert("제목을 입력하세요");
  if (!postContent.value.trim()) return alert("내용을 입력하세요");

  saving.value = true;
  try {
    await modifyPost(id, {
      postTitle: postTitle.value,
      postContent: postContent.value,
      fileIdList: fileIdList.value, // 연결할 파일ID 리스트
    });

    alert("수정 완료");
    router.push('/post');
  } catch (e: any) {
    alert(e?.message || "수정 실패");
  } finally {
    saving.value = false;
  }
}

async function onRemove() {
  const ok = confirm("삭제하시겠습니까?");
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
.page { display:flex; flex-direction:column; gap:12px; }
.h1 { margin:0; font-size:26px; letter-spacing:-0.4px; }
.card{
  border:1px solid #eee; border-radius:18px; background:#fff;
  padding:18px; display:flex; flex-direction:column; gap:10px;
}
.label{ font-size:13px; color:#444; font-weight:800; margin-top:6px; }
.input{
  padding:10px 12px; border-radius:12px; border:1px solid #e8e8e8; outline:none;
}
.textarea{
  min-height:220px; padding:10px 12px; border-radius:12px; border:1px solid #e8e8e8;
  outline:none; resize: vertical; font-family: ui-sans-serif, system-ui;
}
.actions{ display:flex; justify-content:flex-end; gap:10px; margin-top:12px; }
.btn{
  border:1px solid #e5e5e5; background:#fff;
  padding:10px 14px; border-radius:12px; cursor:pointer;
  text-decoration:none; color:#111;
}
.primary{ background:#111; color:#fff; border-color:#111; }
.primary:disabled{ opacity:0.6; cursor:not-allowed; }
.state{
  padding:18px; border-radius:16px; border:1px solid #eee; background:#fff; color:#444;
}
.danger {
  border-color: #ffd7d7;
  background: #fff5f5;
  color: #b40000;
}
.error{ border-color:#ffd7d7; background:#fff5f5; color:#b40000; }
</style>
