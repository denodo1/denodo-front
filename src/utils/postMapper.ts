export type RawPost = Record<string, any>;

export type Post = {
  postId: number;
  postTitle: string;
  postContent: string;
  postAuthor: string;
  postDelYn: string;
  createDate: string;
  updateDate: string;
};

export function mapRawPost(raw: RawPost): Post {
  return {
    postId: Number(raw.POST_ID ?? raw.postId ?? 0),
    postTitle: String(raw.POST_TITLE ?? raw.postTitle ?? ""),
    postContent: String(raw.POST_CONTENT ?? raw.postContent ?? ""),
    postAuthor: String(raw.POST_AUTHOR ?? raw.postAuthor ?? ""),
    postDelYn: String(raw.POST_DEL_YN ?? raw.postDelYn ?? "N"),
    createDate: String(raw.CREATE_DATE ?? raw.createDate ?? ""),
    updateDate: String(raw.UPDATE_DATE ?? raw.updateDate ?? ""),
  };
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  // 백엔드가 "2026-01-13T07:06:53.000+00:00" 이런 형식이어서 Date로 변환 가능
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}
