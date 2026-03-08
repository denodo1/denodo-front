<template>
  <div class="uploader">
    <div class="row">
      <label class="label">첨부파일</label>
      <input
        class="file"
        type="file"
        multiple
        accept="image/*"
        :disabled="uploading"
        @change="onPick"
      />
    </div>

    <div v-if="uploading" class="hint">업로드 중...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="files.length" class="list">
      <div v-for="f in files" :key="f.fileId" class="item">
        <!-- 이미지 미리보기 (큰 것만 줄임) -->
        <img
          v-if="isImage(f.url)"
          class="img"
          :src="fullUrl(f.url)"
          :alt="fileLabel(f)"
          loading="lazy"
        />

        <!-- 삭제 버튼 (작은 X) -->
        <button class="remove" type="button" @click="remove(f.fileId)" aria-label="remove">
          ×
        </button>

        <!-- 파일명 (클릭하면 다운로드) -->
        <a
          class="filename"
          :href="fullUrl(f.url)"
          :download="downloadName(f)"
          @click.stop
        >
          {{ fileLabel(f) }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { uploadFile } from "@/api/fileApi"; // 너 프로젝트 경로에 맞게 유지/수정

// 업로드 결과 타입 (서버 응답 + 화면에서 쓸 필드)
export type UploadedFile = {
  fileId: number;
  url: string;               // "/uploads/2026/01/xxx.png" 형태 (또는 "/api/uploads/..." 가능)
  originName?: string;
  saveName?: string;
  fileSize?: number;
  originalFileName?: string; // 프론트에서 선택한 파일명 보존용
};

const props = defineProps<{
  modelValue: UploadedFile[];      // v-model
  apiBaseUrl?: string;             // 필요 시 외부에서 주입
}>();

const emit = defineEmits<{
  (e: "update:modelValue", v: UploadedFile[]): void;
}>();

const uploading = ref(false);
const error = ref<string | null>(null);

const files = computed(() => props.modelValue ?? []);

function setFiles(next: UploadedFile[]) {
  emit("update:modelValue", next);
}

function isImage(url: string) {
  return /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(url || "");
}

/**
 * base URL 구성:
 * - 운영/로컬 공통으로 쓰려면 VITE_API_BASE_URL에 "/api"까지 포함시키는 방식을 추천 (너가 지금 쓰는 방식)
 *   예) VITE_API_BASE_URL=http://localhost:8080/api
 */
function fullUrl(url: string) {
  if (!url) return "";
  if (url.startsWith("http")) return url;

  const base = props.apiBaseUrl ?? import.meta.env.VITE_API_BASE_URL ?? "";

  // base가 끝에 / 있고 url이 /로 시작하면 // 방지
  if (base.endsWith("/") && url.startsWith("/")) return `${base}${url.slice(1)}`;
  // base가 끝에 / 없고 url도 / 없으면 / 보정
  if (!base.endsWith("/") && !url.startsWith("/")) return `${base}/${url}`;

  return `${base}${url}`;
}

function fileLabel(f: UploadedFile) {
  return f.originName || f.originalFileName || f.saveName || `file-${f.fileId}`;
}

function downloadName(f: UploadedFile) {
  // 다운로드 시 원본명 우선
  return (f.originName || f.originalFileName || f.saveName || `file-${f.fileId}`) as string;
}

async function onPick(e: Event) {
  const input = e.target as HTMLInputElement;
  const list = input.files ? Array.from(input.files) : [];
  if (!list.length) return;

  uploading.value = true;
  error.value = null;

  try {
    const next = [...files.value];

    // 순차 업로드(안정적)
    for (const file of list) {
      const uploaded = await uploadFile(file);

      next.push({
        ...uploaded,
        fileId: Number(uploaded.fileId),
        url: String(uploaded.url),
        originalFileName: file.name,
      });
    }

    setFiles(next);
    input.value = ""; // 같은 파일 다시 선택 가능
  } catch (err: any) {
    error.value = err?.message || "파일 업로드 실패";
  } finally {
    uploading.value = false;
  }
}

function remove(fileId: number) {
  const next = files.value.filter((x) => x.fileId !== fileId);
  setFiles(next);
}
</script>

<style scoped>
.uploader {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-weight: 800;
  font-size: 13px;
  color: #444;
}

.file {
  padding: 10px 0;
}

.hint {
  font-size: 13px;
  color: #666;
}

.error {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #ffd7d7;
  background: #fff5f5;
  color: #b40000;
  font-size: 13px;
}

.list {
  display: grid;
  gap: 12px;
}

.item {
  position: relative;
  margin-top: 6px;
  padding: 0;
  border: none;
  background: transparent;
}

/* 이미지: 원본 비율 유지 + 큰 이미지만 줄임 */
.img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 240px; /* 여기만 취향대로 조절 */
  object-fit: contain;
}

/* 파일명: 클릭하면 다운로드 */
.filename {
  display: inline-block;
  margin-top: 6px;
  font-size: 13px;
  color: #333;
  text-decoration: underline;
  cursor: pointer;
}

/* 오른쪽 상단 작은 X */
.remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
</style>
