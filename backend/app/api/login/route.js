import { NextResponse } from "next/server";
import { checkPassword, authCookie, clearAuthCookie, isAuthed } from "@/lib/auth";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function GET(request) {
  return NextResponse.json({ authed: isAuthed(request) });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (!checkPassword(body.password || "")) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(authCookie());
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(clearAuthCookie());
  return res;
}
