const serverBase = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000"
).replace(/\/+$/, "");

const clientBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

export const API = typeof window === "undefined" ? serverBase : clientBase;

export function assetUrl(src) {
  if (!src) return "";
  if (/^(https?:)?\/\/|^data:|^blob:/.test(src)) return src;
  const base = typeof window === "undefined" ? serverBase : clientBase;
  return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
}
