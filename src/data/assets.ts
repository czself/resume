export const resumeDocumentVersion = "20261211-sentry-real";

export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
