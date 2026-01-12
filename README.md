# denodo-front

Denodo 서비스의 **Front-end 정적 웹 애플리케이션**입니다.  
Vue 3 + Vite 기반으로 개발되며, **빌드 산출물(dist)** 을 Nginx를 통해 서비스합니다.

---

## 🧱 Tech Stack

| 구분 | 버전 |
|---|---|
| Framework | Vue 3.5.24 |
| Build Tool | Vite |
| Language | TypeScript |
| Node.js | 20.19.6 (LTS) |
| npm | 10.8.2 |
| Runtime (운영) | Nginx (Static Hosting) |

---

## 📁 Project Structure

```bash
denodo-front/
├─ src/
│  ├─ components/        # Vue components
│  ├─ assets/            # Static assets (css, images, etc.)
│  ├─ App.vue
│  └─ main.ts
├─ index.html            # Entry HTML
├─ package.json
├─ package-lock.json
├─ vite.config.ts
├─ tsconfig*.json
└─ README.md
```

⚠️ node_modules/, dist/ 디렉토리는 Git 형상관리 대상이 아닙니다.

---

## 🚀 Local Development

### 버전 확인

```bash
node -v
npm -v
```

### Dependency Install

```bash
npm install
```

### Run Dev Server
기본 접속 URL
👉 http://localhost:5173

```bash
npm run dev
```

---

## 🚀 Build (운영 배포용)

운영 서버(Nginx)에 배포할 정적 파일(dist) 을 생성합니다.

```bash
npm run build
```

빌드 완료 후 생성 경로:

```text
dist/
```

---

## 📦 Deployment (Nginx)

운영 환경에서는 Node.js를 실행하지 않습니다.
빌드된 정적 파일만 Nginx에서 서빙합니다.

### 배포 절차
1. 로컬(Windows)에서 빌드

```bash
npm run build
```

2. 생성된 dist/ 내부 파일을 서버로 업로드

3. 서버 배포 경로

```text
/var/www/front/
```

4. Nginx 설정 반영

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 🌐 Domain Structure

| 역할 | 도메인 |
|---|---|
| Front-end | https://denodo.kr |
| Back-end API | https://api.denodo.kr/api |

Front-end는 SPA (Single Page Application) 구조입니다.
API 호출은 서브도메인 분리 구조를 사용합니다.

---

## ✨ Author

- **denodo / JAEHEE**
- Frontend / Infrastructure / Cloud Architecture

---