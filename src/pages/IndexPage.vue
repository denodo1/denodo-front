<template>
  <section class="page">
    <div class="hero">
      <div class="left">
        <div class="badge">
          <span class="dot"></span>
          <span>Denodo API</span>
        </div>

        <h1 class="title">서비스 상태 페이지</h1>
        <p class="desc">
          이 페이지가 보이면 DNS / SSL / Reverse Proxy 설정이 정상입니다.
        </p>

        <div class="actions">
          <router-link to="/post" class="btn primary">블로그 보기</router-link>
          <a class="btn" :href="apiUrl + '/api/db/test'" target="_blank" rel="noreferrer">
            Health
          </a>
          <a class="btn" :href="apiUrl + '/swagger-ui/index.html'" target="_blank" rel="noreferrer">
            Swagger
          </a>
        </div>

        <div class="meta">
          <div><b>Front</b>: denodo.kr</div>
          <div><b>API</b>: api.denodo.kr</div>
        </div>
      </div>

      <div class="right">
        <div class="status-card">
          <div class="label">STATUS</div>
          <div class="status">RUNNING</div>
          <div class="sub">Tomcat · Spring Boot · Java 21</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const apiUrl = import.meta.env.VITE_API_BASE_URL || "";
</script>

<style scoped>
.page { padding: 6px 0; }
.hero {
  border: 1px solid #eee;
  border-radius: 22px;
  background: rgba(255,255,255,0.9);
  padding: 22px;
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 18px;
}
.badge{
  display:inline-flex; align-items:center; gap:10px;
  padding: 8px 12px; border:1px solid #eee; border-radius:999px;
  background:#fff;
}
.dot{ width:10px; height:10px; border-radius:999px; background:#16a34a; }
.title{ margin:14px 0 6px; font-size:32px; letter-spacing:-0.6px; }
.desc{ margin:0; color:#555; line-height:1.6; }
.actions{ display:flex; gap:10px; margin-top:16px; flex-wrap:wrap; }
.btn{
  border:1px solid #e5e5e5; background:#fff; color:#111;
  padding:10px 14px; border-radius:12px; text-decoration:none;
}
.primary{ background:#111; color:#fff; border-color:#111; }
.meta{
  margin-top:18px; color:#444; font-size:13px; line-height:1.8;
  border-top:1px solid #f2f2f2; padding-top:14px;
}
.status-card{
  border:1px solid #eee; border-radius:18px; background:#fff; padding:16px;
  height:100%;
  display:flex; flex-direction:column; justify-content:center; gap:10px;
}
.label{ font-size:12px; color:#777; letter-spacing:0.4px; }
.status{ font-size:22px; font-weight:900; color:#16a34a; }
.sub{ font-size:12px; color:#666; }
@media (max-width: 980px){
  .hero{ grid-template-columns: 1fr; }
}
</style>
