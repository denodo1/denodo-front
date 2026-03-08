export type RawPost = Record<string, any>;

export type Post = {
  postId: number;
  postTitle: string;
  postContent: string;
  postAuthor: string;
  postDelYn: string;
  createDate: string;
  updateDate: string;
  files: PostFile[];
};

// 업로드된 파일 타입 (프론트 기준)
export type PostFile = {
  fileId: number;
  url: string;           // "/uploads/2026/01/xxx.png"
  originName?: string;
  saveName?: string;
  fileSize?: number;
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
    files: Array.isArray(raw.files)
      ? raw.files
          .map((f: any) => ({
            fileId: Number(f.fileId ?? 0),
            url: String(f.url ?? ""), // "/uploads/..."
            originName: f.originName,
            saveName: f.saveName,
            fileSize: f.fileSize != null ? Number(f.fileSize) : undefined,
          }))
          .filter((f) => f.fileId > 0 && !!f.url)
      : [],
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
