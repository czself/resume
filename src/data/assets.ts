export const resumeDocumentVersion = "20261221-nanopb";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
