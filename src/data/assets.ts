export const resumeDocumentVersion = "20261108-rm-technical";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
