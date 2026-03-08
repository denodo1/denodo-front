import { http } from "@/api/http";

export type UploadedFile = {
  fileId: number;
  url: string;
  originName?: string;
  saveName?: string;
};

export async function uploadFile(file: File): Promise<UploadedFile> {
  const form = new FormData();
  form.append("file", file);

  const res = await http.post("/files", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  // 백엔드: { fileId, url }
  return {
    fileId: Number(res.data.fileId),
    url: String(res.data.url),
  };
}
