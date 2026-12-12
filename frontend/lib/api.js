export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function assetUrl(src) {
  if (!src) return "";
  if (/^(https?:)?\/\/|^data:|^blob:/.test(src)) return src;
  return `${API}${src.startsWith("/") ? "" : "/"}${src}`;
}
