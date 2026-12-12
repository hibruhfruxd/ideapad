export const dynamic = "force-dynamic";

import { API } from "@/lib/api";
import { seed } from "@/lib/seed";

export async function getContent() {
  try {
    const res = await fetch(`${API}/api/content`, { cache: "no-store" });
    if (!res.ok) throw new Error("bad");
    return await res.json();
  } catch {
    return seed;
  }
}
