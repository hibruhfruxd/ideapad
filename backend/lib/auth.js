import { cookies } from "next/headers";

const COOKIE = "ideapad_admin";

function expected() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

export function isAuthed(request) {
  // Bearer token (used by separate admin app)
  const auth = request?.headers?.get?.("authorization") || "";
  if (auth === `Bearer ${expected()}`) return true;
  // Cookie (same-origin use)
  try {
    const store = cookies();
    return store.get(COOKIE)?.value === expected();
  } catch {
    return false;
  }
}

export function authCookie() {
  return { name: COOKIE, value: expected(), httpOnly: true, sameSite: "lax", path: "/" };
}

export function clearAuthCookie() {
  return { name: COOKIE, value: "", httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 };
}

export function checkPassword(password) {
  return password === expected();
}
