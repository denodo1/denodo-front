<script setup lang="ts">
import AppHeader from "@/components/AppHeader.vue";
import SideBar from "@/components/SideBar.vue";
</script>

<template>
  <div class="app">
    <AppHeader />

    <main class="wrap">
      <div class="grid">
        <div class="main">
          <router-view />
        </div>
        <div class="side">
          <SideBar />
        </div>
      </div>
    </main>

    <footer class="footer">
      <div class="inner">© denodo • Vue 3</div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #fafafa;
  color: #111;
}
.wrap {
  max-width: 1080px;
  margin: 0 auto;
  padding: 18px 16px 40px;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 16px;
  align-items: start;
}
.main { min-width: 0; }
.side { position: sticky; top: 76px; }

.footer {
  border-top: 1px solid #eee;
  background: #fff;
}
.footer .inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 16px;
  color: #666;
  font-size: 12px;
}
@media (max-width: 980px) {
  .grid { grid-template-columns: 1fr; }
  .side { position: static; }
}
</style>
