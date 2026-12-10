export const resumeDocumentVersion = "20261130-v2";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
