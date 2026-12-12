import { promises as fs } from "fs";
import path from "path";
import { seed } from "@/data/seed";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "content.json");

function merge(defaults, stored) {
  if (Array.isArray(defaults)) return Array.isArray(stored) ? stored : defaults;
  if (defaults && typeof defaults === "object") {
    const out = { ...defaults };
    if (stored && typeof stored === "object") {
      for (const key of Object.keys(stored)) {
        out[key] = key in defaults ? merge(defaults[key], stored[key]) : stored[key];
      }
    }
    return out;
  }
  return stored === undefined ? defaults : stored;
}

export async function getContent() {
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    return merge(seed, JSON.parse(raw));
  } catch {
    return seed;
  }
}

export async function saveContent(content) {
  await fs.mkdir(dataDir, { recursive: true });
  const merged = merge(seed, content);
  await fs.writeFile(dataFile, JSON.stringify(merged, null, 2), "utf8");
  return merged;
}

export { seed };
