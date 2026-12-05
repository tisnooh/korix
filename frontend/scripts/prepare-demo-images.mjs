// Authoring utility: store the stock photographs used by the fictional demos locally.
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(root, "public/assets/demos");
await mkdir(directory, { recursive: true });
const modules = ["AuroraDemo", "DentalaDemo", "NocturneDemo", "LuminanceDemo"];
const sources = new Map();
for (const name of modules) {
  const file = path.join(root, "src/components/demos", `${name}.tsx`);
  let source = await readFile(file, "utf8");
  for (const id of new Set(source.match(/photo-\d+-[a-f0-9]+/g) || [])) {
    const record = sources.get(id) || { id, source: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=82&fm=webp`, local: `/assets/demos/${id}.webp`, demos: [] };
    record.demos.push(name); sources.set(id, record);
  }
  source = source.replace(/https:\/\/images\.unsplash\.com\/(photo-\d+-[a-f0-9]+)\?[^"\s]+/g, "/assets/demos/$1.webp");
  source = source.replace('const photo = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;', 'const photo = (id: string) => `/assets/demos/${id}.webp`;');
  source = source.replace(/photo\("(photo-\d+-[a-f0-9]+)",\s*\d+\)/g, 'photo("$1")');
  await writeFile(file, source);
}
const queue = [...sources.values()];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const item = queue.shift();
    const destination = path.join(directory, `${item.id}.webp`);
    try { await access(destination); continue; } catch { /* Download missing assets. */ }
    const response = await fetch(item.source, { signal: AbortSignal.timeout(60000) });
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) throw new Error(`${item.id}: ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    await writeFile(destination, bytes);
    console.log(`${item.id}: ${bytes.length} bytes`);
  }
}));
await mkdir(path.join(root, "../docs"), { recursive: true });
await writeFile(path.join(root, "../docs/demo-image-sources.json"), JSON.stringify({ purpose: "Stock imagery illustrating four explicitly fictional portfolio demos, not real businesses or client work.", provider: "Unsplash", photos: [...sources.values()] }, null, 2));
console.log(`${sources.size} photographs stored locally.`);
