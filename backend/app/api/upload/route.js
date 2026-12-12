import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthed } from "@/lib/auth";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function POST(request) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const form = await request.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const safeBase = (file.name || "upload").replace(/[^a-zA-Z0-9._-]/g, "_");
  const name = `${Date.now()}-${safeBase}`;

  // TODO: when Supabase is configured, upload to Supabase Storage instead.
  // if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) { ... }

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, name), bytes);
  return NextResponse.json({ url: `/uploads/${name}` });
}
