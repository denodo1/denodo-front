import { http } from "@/api/http";
import { mapRawPost, type Post } from "@/utils/postMapper";

export type PostListResponse = {
  size: number;
  total: number;
  page: number;
  postList: any[];
};

export async function getPostList(params?: { page?: number; size?: number }) {
  // 백엔드가 파라미터를 아직 안 받더라도, 프론트는 준비해둠
  const res = await http.get<PostListResponse>("/post", { params });
  const data = res.data;
  return {
    size: data.size ?? params?.size ?? 10,
    total: data.total ?? 0,
    page: data.page ?? params?.page ?? 0,
    posts: Array.isArray(data.postList) ? data.postList.map(mapRawPost) : ([] as Post[]),
  };
}

export async function getPost(id: number) {
  const res = await http.get(`/post/${id}`);
  return mapRawPost(res.data);
}

export async function createPost(payload: {
  postTitle: string;
  postContent: string;
  postAuthor: string;
  fileIdList?: number[];
}) {
  const res = await http.post("/post", payload);
  return res.data; // {result:"OK"} 또는 {postId:...}
}

export async function modifyPost(
  id: number,
  payload: {
    postTitle: string;
    postContent: string;
    fileIdList?: number[];
  }
) {
  const res = await http.put(`/post/${id}`, payload);
  return res.data;
}

export async function removePost(id: number) {
  const res = await http.delete(`/post/${id}`);
  return res.data;
}
