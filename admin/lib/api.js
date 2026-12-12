const raw =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "");
export const API = raw.replace(/\/+$/, "");

export function assetUrl(url) {
  if (!url) return "";
  if (/^(https?:)?\/\/|^data:|^blob:/.test(url)) return url;
  return `${API}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function authHeaders(password) {
  if (!password) return {};
  return { Authorization: `Bearer ${password}` };
}

