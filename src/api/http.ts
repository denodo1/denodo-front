import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "";

export const http = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 필요하면 토큰/로깅 인터셉터 추가
http.interceptors.response.use(
  (res) => res,
  (err) => {
    // 공통 에러 처리 포인트
    return Promise.reject(err);
  }
);
