export const resumeDocumentVersion = "20261229-v3";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
