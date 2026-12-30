import { test, expect, type Locator } from "@playwright/test";
import { portfolioDemos } from "../src/lib/demos";
import { projects, formats, type Format } from "../src/lib/projects";

async function checkCapture(image: Locator, path: string) {
  await expect.poll(() => image.evaluate(node =>
    new URL((node as HTMLImageElement).src).searchParams.get("url"),
  )).toBe(path);
  await image.evaluate(node => (node as HTMLImageElement).decode());
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("dix fiches et quatre filtres accessibles au clavier", async ({ page }) => {
  await page.goto("/realisations");
  const cards = page.locator(".project-route-card");
  await expect(cards).toHaveCount(10);
  expect(new Set(projects.map(p => p.image)).size).toBe(10);
  for (const [i, project] of projects.entries()) {
    await expect(cards.nth(i).locator("img")).toHaveAttribute("src", new RegExp(encodeURIComponent(project.image).replaceAll(".", "\\.")));
  }
  const counts = [3, 3, 2, 2];
  for (const [i, label] of Object.values(formats).entries()) {
    const filter = page.getByRole("button", {name: label, exact: true});
    await filter.press("Enter");
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(counts[i]);
  }
  await page.getByRole("button", { name: "Tous les projets" }).click();
  await expect(cards).toHaveCount(10);
});

test("chaque prestation ouvre uniquement les démos correspondantes", async ({ page }) => {
  for (const service of Object.keys(formats) as Format[]) {
    await page.goto("/services/" + service);
    const links = page.locator(".service-samples a[href^='/demo/']");
    const expected = projects.filter(p => p.service === service);
    await expect(links).toHaveCount(expected.length);
    for (const [i, project] of expected.entries()) {
      const demo = portfolioDemos.find(d => d.project === project.slug)!;
      const section = service === "landing-page" ? (project.visit?.path ?? "") : "";
      await expect(links.nth(i)).toHaveAttribute("href", "/demo/" + demo.site + section);
    }
  }
});

for (const demo of portfolioDemos) {
  test(demo.name + " · fiche et démonstration isolée", async ({page}) => {
    const path = "/demo/" + demo.site;
    await page.goto("/realisations/" + demo.project);
    const image = page.locator(".case-visual img");
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    if (demo.sections.some(s => s === "avant")) {
      await page.getByRole("button", {name:"Avant",exact:true}).click();
      const item = projects.find(p => p.slug === demo.project)!;
      await checkCapture(image, item.initialImage!);
      await expect(page.getByText("Explorer cette version")).toHaveAttribute("href", path+"/avant");
      await page.getByRole("button", {name:"Après",exact:true}).click();
      await checkCapture(image, item.image);
    }
    await page.getByRole("link", {name:"Visiter la démo"}).click();
    await expect(page).toHaveURL(new RegExp(path+"$"));
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".site-header")).toHaveCount(0);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel=icon][href="/assets/demos/'+demo.site+'.svg"]')).toHaveCount(1);
    await expect(page.getByText(/fictif/i).first()).toBeVisible();
    await expect(page.locator('a[href="/realisations/'+demo.project+'"]').first()).toBeVisible();
    for (const width of [360,390,430,768,1024,1440,1920]) {
      await page.setViewportSize({width,height:900});
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("les nouvelles interactions des vitrines", async ({page}) => {
  await page.goto("/demo/aurora/maison");
  await page.getByRole("button", {name:"Photo suivante"}).click();
  await expect(page.locator("figcaption")).toContainText("2 / 5");
  await page.goto("/demo/dentala");
  await page.getByText("L’équipe et les horaires").click();
  await expect(page.locator("#equipe")).toContainText("Lila");
  await page.goto("/demo/nocturne/biens");
  await page.getByRole("searchbox").fill("atelier");
  await expect(page.getByRole("status")).toContainText("1 bien");
  const next = page.getByRole("button", {name:/Photo suivante/});
  await next.click();
  await expect(next).toHaveAccessibleName(/2 sur 2/);
});

test("les formulaires ne transmettent rien avant hydratation", async ({browser,baseURL}) => {
  const page = await browser.newPage({javaScriptEnabled:false,baseURL});
  try {
    for (const path of ["aurora/reservation", "dentala/rendez-vous", "nocturne/contact", "aurora-luminance/rendez-vous", "ansebrune", "pierreligne", "veltrek"]) {
      await page.goto("/demo/"+path);
      await expect(page.locator("form")).toHaveAttribute("inert", "");
      await expect(page.locator("form > fieldset:disabled")).toHaveCount(1);
      await expect(page.locator("form button:disabled").first()).toBeAttached();
      await expect(page.locator("form :is(input, select, button):enabled")).toHaveCount(0);
    }
  } finally {
    await page.close();
  }
});

test("les choix du premier écran sont repris dans le parcours", async ({page}) => {
  await page.goto("/demo/aurora");
  await page.getByRole("button", {name: "Dîner"}).click();
  await page.getByRole("link", {name:"Réserver une table", exact:true}).first().click();
  await expect(page.locator('select[name="service"]')).toHaveValue("Dîner · 19 h 30");
  await page.goto("/demo/nocturne");
  await page.getByRole("button", {name:"Cadrage suivant"}).click();
  await expect(page.getByText("Lumière traversante", {exact:true}).first()).toBeVisible();
  await page.goto("/demo/pistonelle");
  await page.getByRole("combobox", {name:"Mon garage"}).selectOption("Altair GT");
  await page.getByRole("link", {name:/Pièces pour Altair GT/}).click();
  await expect(page.getByRole("combobox", {name:"Véhicule",exact:true})).toHaveValue("Altair GT");
});
