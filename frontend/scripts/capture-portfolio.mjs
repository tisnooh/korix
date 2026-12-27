// Run from frontend after starting a production build on localhost.
import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const sites = ["aurora","dentala","nocturne","pistonelle","tramevive","brumeor","pliheure","veltrek","pierreligne","ansebrune","pierreligne/avant","ansebrune/avant"];
const port = Number(process.env.KORIX_TEST_PORT || 3100);
const url = "http://127.0.0.1:" + port;
const root = process.env.KORIX_CAPTURE_DIR || "test-results/portfolio";
await mkdir(root, {recursive: true});
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined});
sharp.cache(false);
sharp.concurrency(1);
const previews = {};
async function preview(name, shot) {
  const bytes = await sharp(shot).webp({quality:90}).toBuffer();
  const version = createHash("sha256").update(bytes).digest("hex").slice(0,12);
  const suffix = name.endsWith("-avant") ? "-avant" : "";
  const stem = name.slice(0, name.length - suffix.length);
  const path = "/assets/previews/" + stem + "-" + version + suffix + ".webp";
  await writeFile("public" + path, bytes);
  previews[name] = path;
}

const reports = {};
const sheets = [[], []];
try {
  for (const [i, site] of sites.entries()) {
    const page = await browser.newPage({viewport:{width:1408,height:768}, reducedMotion:"reduce"});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
    await page.goto(url + "/demo/" + site);
    const name = site.replace("/", "-");
    for (const [j, width] of [1408,390].entries()) {
      await page.setViewportSize({width,height:j ? 844 : 768});
      await page.evaluate(async () => {
        await Promise.all([...document.images].filter(el => el.getBoundingClientRect().top < innerHeight).map(el => el.decode()));
        await document.fonts.ready;
      });
      const shot = await page.screenshot({animations:"disabled"});
      if (errors.length) throw new Error(errors.join(", "));
      if (j) await sharp(shot).webp({quality:90}).toFile(root + "/" + name + "-mobile.webp");
      else await preview(name, shot);
      const w=j ? 195 : 440, h=j ? 422 : 240, cols=j ? 6 : 3;
      sheets[j].push({input:await sharp(shot).resize(w,h).png().toBuffer(),left:i%cols*w,top:Math.floor(i/cols)*h});
    }
    const metrics = await page.evaluate(() => ({
      kib: Math.round(performance.getEntriesByType("resource").reduce((n,r) => n + r.transferSize,0) / 1024),
      loadMs: Math.round(performance.getEntriesByType("navigation")[0].loadEventEnd),
    }));
    reports[site] = {...metrics,errors};
    console.log(site, reports[site]);
    await page.close();
  }
  const filterPage = await browser.newPage({viewport: {width: 514, height: 756}, reducedMotion:"reduce"});
  await filterPage.goto(url + "/demo/nocturne/biens");
  await filterPage.getByLabel("Ville").selectOption("Paris");
  await filterPage.getByRole("status").filter({hasText:"1 bien"}).waitFor();
  await filterPage.evaluate(()=>document.fonts.ready);
  await filterPage.getByLabel("Ville").evaluate(el=>el.closest('label').parentElement.scrollIntoView());
  await filterPage.locator("article img").first().evaluate(img=>img.decode());
  await filterPage.evaluate(()=>document.activeElement?.blur());
  const paris = await filterPage.screenshot({animations:"disabled", clip:{x:0,y:0,width:514,height:708}});
  await preview("nocturne-filtre-paris", paris);
  await filterPage.close();
  // Distinct optimizer URLs are required because images are cached for a year.
  await writeFile("src/lib/previews.json", JSON.stringify(previews, null, 2) + "\n");
  for(const j of [0,1]) {
    const create = {width:j ? 1170 : 1320,height:j ? 844 : 960,channels:3,background:"white"};
    await sharp({create}).composite(sheets[j]).png().toFile(root+"/sites"+j+".png");
  }
  await writeFile(root+"/metrics.json", JSON.stringify(reports,null,2));
} finally {
  await browser.close();
}
