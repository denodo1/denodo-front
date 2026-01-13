<template>
  <aside class="sidebar">
    <div class="card">
      <div class="h">About</div>
      <div class="p">
        Vue 3 기반의 블로그형 게시판<br />
        API: <code>/api/post</code>
      </div>
    </div>

    <div class="card">
      <div class="h">Quick</div>
      <div class="links">
        <router-link to="/post" class="a">전체 글</router-link>
        <router-link to="/write" class="a">글쓰기</router-link>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.card {
  border: 1px solid #eee;
  border-radius: 18px;
  background: #fff;
  padding: 16px;
}

.h {
  font-weight: 800;
  font-size: 15px;
  margin-bottom: 10px;
}

.p {
  font-size: 13px;
  color: #555;
  line-height: 1.6;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.a {
  text-decoration: none;
  color: #111;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #f0f0f0;
  background: #fafafa;
  text-align: center;
  font-weight: 600;
}

.a:hover {
  background: #f2f2f2;
}

code {
  background: #f6f6f6;
  padding: 2px 6px;
  border-radius: 6px;
}
</style>
