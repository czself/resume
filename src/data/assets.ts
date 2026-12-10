export const resumeDocumentVersion = "20261210-v3";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
