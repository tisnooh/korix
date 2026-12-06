// Capture the actual demo homepages; never substitute an unrelated mockup.
import { chromium } from "playwright";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = process.env.DEMO_ASSET_ROOT || fileURLToPath(new URL("../", import.meta.url));
const baseURL = process.env.DEMO_CAPTURE_URL || "http://127.0.0.1:3100";
const sites = [
  ["aurora", "restaurant-aurora", "Aurora"],
  ["dentala", "clinique-dentala", "Dentala"],
  ["nocturne", "immobilier-nocturne", "Nocturne"],
  ["aurora-luminance", "beaute-aurora-luminance", "Aurora Luminance"],
];
const directory = path.join(root, "public/assets/previews");
await mkdir(directory, { recursive: true });
let projects = await readFile(path.join(root, "src/lib/projects.ts"), "utf8");
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });
const captures = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  for (const [site, slug, name] of sites) {
    await page.goto(`${baseURL}/demo/${site}`, { waitUntil: "networkidle" });
    await page.locator("h1").waitFor();
    const fonts = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter(image => image.getBoundingClientRect().top < innerHeight).map(image => image.decode().catch(() => undefined)));
      window.scrollTo(0, 0);
      return [...document.fonts].filter(font => font.status === "loaded").map(font => font.family);
    });
    const bytes = await page.screenshot({ type: "jpeg", quality: 90, animations: "disabled", caret: "hide" });
    const sha = createHash("sha256").update(bytes).digest("hex");
    const image = `/assets/previews/${site}-${sha.slice(0, 12)}.jpg`;
    await writeFile(path.join(root, "public", image), bytes);
    projects = projects.replace(new RegExp(`(slug: "${slug}"[\\s\\S]*?image: ")[^"]+("[\\s\\S]*?alt: ")[^"]+(")`), `$1${image}$2Capture du site de démonstration ${name}, page d’accueil$3`);
    captures.push({ site, route: `/demo/${site}`, image, sha256: sha, width: 1440, height: 900, fonts });
    console.log(`${name}: ${image}; fonts: ${fonts.join(", ")}`);
  }
} finally { await browser.close(); }
await writeFile(path.join(root, "src/lib/projects.ts"), projects);
await writeFile(path.join(root, "../docs/demo-preview-sources.json"), JSON.stringify({ method: "Unmodified browser viewport screenshots of the local production build", captures }, null, 2));
