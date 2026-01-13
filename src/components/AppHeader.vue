<template>
  <header class="header">
    <div class="header-inner">
      <router-link to="/" class="brand">
        <span class="dot"></span>
        <span class="title">denodo</span>
      </router-link>

      <nav class="nav">
        <router-link to="/post" class="nav-link">Post</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #eee;
}
.header-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #111;
}
.title {
  font-weight: 800;
  letter-spacing: -0.3px;
  color: #111;
}
.nav {
  display: flex;
  gap: 10px;
}
.nav-link {
  text-decoration: none;
  color: #333;
  padding: 8px 10px;
  border-radius: 10px;
}
.nav-link:hover {
  background: #f4f4f4;
}
.nav-cta {
  border: 1px solid #ddd;
  background: #fff;
}
</style>
