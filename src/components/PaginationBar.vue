<template>
  <div class="bar">
    <button class="btn" :disabled="page <= 0" @click="$emit('change', page - 1)">이전</button>
    <div class="info">
      <span class="p">page</span>
      <b>{{ page + 1 }}</b>
      <span class="p">/</span>
      <b>{{ totalPages }}</b>
    </div>
    <button class="btn" :disabled="page >= totalPages - 1" @click="$emit('change', page + 1)">다음</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{ page: number; size: number; total: number }>();
defineEmits<{ (e: "change", nextPage: number): void }>();

const totalPages = computed(() => {
  const t = Number(props.total ?? 0);
  const s = Number(props.size ?? 10);
  return Math.max(1, Math.ceil(t / s));
});
</script>

<style scoped>
.bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 14px;
}
.btn {
  border: 1px solid #e5e5e5;
  background: #fff;
  padding: 10px 14px;
  border-radius: 12px;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.info {
  color: #333;
  font-size: 13px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.p {
  color: #777;
}
</style>
