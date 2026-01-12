<script setup lang="ts">
const frontDomain = "denodo.kr";
const apiDomain = "api.denodo.kr";
</script>

<template>
  <div class="page">
    <div class="card">
      <div class="header">
        <div class="logo">🟢</div>
        <div>
          <h1>Denodo API</h1>
          <p class="subtitle">백엔드 서비스 상태 페이지 (Vue 3)</p>
        </div>
        <div class="status">RUNNING</div>
      </div>

      <div class="content">
        <section>
          <h3>Quick Links</h3>
          <div class="links">
            <a href="/api" target="_blank">API Base (/api)</a>
            <a href="/api/health" target="_blank">Health</a>
            <a href="/swagger-ui/index.html" target="_blank">Swagger</a>
          </div>
          <p class="tech">Tomcat · Spring Boot · Java 21</p>
        </section>

        <section>
          <h3>Info</h3>
          <p>이 페이지가 보이면 DNS / SSL / Reverse Proxy 설정이 정상입니다.</p>
          <ul>
            <li><b>Front</b> : {{ frontDomain }}</li>
            <li><b>API</b> : {{ apiDomain }}</li>
          </ul>
        </section>
      </div>

      <footer>
        © 2026 denodo
      </footer>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0f172a, #020617);
  color: #e5e7eb;
}

.card {
  width: 860px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 24px 28px;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.logo {
  font-size: 32px;
}

.subtitle {
  font-size: 14px;
  color: #9ca3af;
}

.status {
  margin-left: auto;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
  font-weight: 600;
  font-size: 13px;
}

.content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.links a {
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #e5e7eb;
  text-decoration: none;
  font-size: 13px;
}

.links a:hover {
  background: rgba(255, 255, 255, 0.15);
}

.tech {
  margin-top: 10px;
  font-size: 13px;
  color: #9ca3af;
}

footer {
  margin-top: 28px;
  font-size: 12px;
  text-align: right;
  color: #9ca3af;
}
</style>
