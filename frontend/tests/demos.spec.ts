import { expect, test, type Page } from "@playwright/test";
import { demos } from "../src/lib/demos";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const demo of demos) {
  test(`${demo.name} : toutes les pages sont isolées, navigables et non indexables`, async ({ page, request }) => {
    for (const section of demo.sections) {
      const path = `/demo/${demo.site}${section ? `/${section}` : ""}`;
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      const html = await response.text();
      expect(html, `${path} robots`).toMatch(/<meta name="robots" content="[^"]*noindex/);
      expect(html.match(/<h1(?:\s|>)/g), `${path} h1`).toHaveLength(1);
      expect(html).toContain(`Navigation ${demo.name}`);
      expect(html).toContain(`/realisations/${demo.project}`);
      for (const slug of demo.sections) expect(html).toContain(`href="/demo/${demo.site}${slug ? `/${slug}` : ""}"`);
    }
    await page.goto(`/demo/${demo.site}`);
    await expect(page.locator(`[data-demo-site="${demo.site}"]`)).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".site-header")).toHaveCount(0);
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
    const navigation = page.getByRole("navigation", { name: `Navigation ${demo.name}`, exact: true });
    const menuButton = page.getByRole("button", { name: "Menu", exact: true });
    if (await menuButton.isVisible()) await menuButton.click();
    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole("link")).toHaveCount(4);
    await navigation.locator(`a[href="/demo/${demo.site}/${demo.sections[1]}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/demo/${demo.site}/${demo.sections[1]}$`));
    await expect(page.locator("h1")).toHaveCount(1);
  });

  test(`${demo.name} : photographies locales et mise en page responsive`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto(`/demo/${demo.site}`);
    const images = page.locator("[data-demo-site] img");
    await expect(images.first()).toBeVisible();
    expect(await images.count()).toBeGreaterThan(0);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("src", /^\/assets\/demos\//);
      await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).complete && (node as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
      expect(dimensions.scroll, `${demo.name} à ${width}px`).toBeLessThanOrEqual(dimensions.client);
    }
  });
}

async function localForm(page: Page, path: string, fill: () => Promise<void>, submit: string, confirmation: RegExp) {
  const posts: string[] = [];
  await page.route("**/*", async route => {
    if (route.request().method() === "POST") { posts.push(route.request().url()); await route.abort(); }
    else await route.continue();
  });
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  // Required fields must prevent an empty submission.
  await page.getByRole("button", { name: submit }).click();
  await expect(page.locator("form")).toBeVisible();
  expect(await page.locator("form").evaluate(form => (form as HTMLFormElement).checkValidity())).toBe(false);
  await fill();
  await page.getByRole("button", { name: submit }).click();
  await expect(page.getByRole("status")).toContainText(confirmation);
  await expect(page.locator("form")).toHaveCount(0);
  expect(posts, "Une démonstration ne doit envoyer aucun POST").toEqual([]);
}

const futureDate = "2099-06-15";

test("Aurora : réservation simulée sans transmission", async ({ page }) => {
  await localForm(page, "/demo/aurora/reservation", async () => {
    await page.getByLabel("Votre nom", { exact: true }).fill("Camille Exemple");
    await page.getByLabel("Votre e-mail").fill("camille@example.com");
    await page.getByLabel("Date souhaitée").fill(futureDate);
    await page.getByLabel("Service").selectOption({ label: "Dîner · 19 h 30" });
    await page.getByRole("checkbox").check();
  }, "Simuler ma réservation", /Aucune réservation n’a été créée et aucune donnée n’a été envoyée/);
});

test("Dentala : demande simulée sans transmission", async ({ page }) => {
  await localForm(page, "/demo/dentala/rendez-vous", async () => {
    await page.getByLabel("Votre nom", { exact: true }).fill("Camille Exemple");
    await page.getByLabel("Adresse e-mail").fill("camille@example.com");
    await page.getByLabel("Objet de la demande").selectOption({ label: "Première visite" });
    await page.getByLabel("Date souhaitée").fill(futureDate);
    await page.getByLabel("Préférence").selectOption({ label: "Matin" });
    await page.getByRole("checkbox").check();
  }, "Simuler ma demande", /Aucun rendez-vous n’a été pris et aucun message n’a été envoyé/);
});

test("Nocturne : projet simulé sans transmission", async ({ page }) => {
  await localForm(page, "/demo/nocturne/contact", async () => {
    await page.getByLabel("Nom complet").fill("Camille Exemple");
    await page.getByLabel("Adresse e-mail").fill("camille@example.com");
    await page.getByLabel("Mon projet").selectOption({ label: "Acheter un bien" });
    await page.getByRole("checkbox").check();
  }, "Simuler ma demande", /Aucun message n’a été envoyé et aucune visite n’a été réservée/);
});

test("Aurora Luminance : créneau et réservation simulés sans transmission", async ({ page }) => {
  await localForm(page, "/demo/aurora-luminance/rendez-vous", async () => {
    await page.getByLabel("Soin souhaité").selectOption("Soin visage essentiel");
    await page.getByLabel("Date souhaitée").fill(futureDate);
    await page.getByRole("radio", { name: "14:00", exact: true }).check();
    await page.getByLabel("Nom pour la simulation").fill("Camille Exemple");
    await page.getByLabel("E-mail pour la simulation").fill("camille@example.com");
  }, "Simuler mon rendez-vous", /Aucun rendez-vous réel n’a été enregistré/);
});

test("Nocturne : filtres combinés, état vide, réinitialisation et détails", async ({ page }) => {
  await page.goto("/demo/nocturne/biens");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("status")).toContainText("5 biens");
  await expect(page.getByRole("button", { name: "Réinitialiser les filtres" })).toHaveCount(0);
  await page.getByLabel("Ville").selectOption("Paris");
  await expect(page.getByRole("status")).toContainText("1 bien");
  await expect(page.getByRole("heading", { name: "L’appartement atelier", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Réinitialiser les filtres" }).click();
  await expect(page.getByRole("status")).toBeFocused();
  await expect(page.getByRole("status")).toContainText("5 biens");
  await page.getByLabel("Ville").selectOption("Paris");
  await page.getByLabel("Type de bien").selectOption("Maison");
  await expect(page.getByRole("heading", { name: "Aucun bien dans cette sélection." })).toBeVisible();
  await page.getByRole("button", { name: "Voir tous les biens" }).click();
  await expect(page.getByRole("status")).toContainText("5 biens");
  const details = page.locator("details").first();
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", "");
  await expect(details.getByText("4 chambres", { exact: true })).toBeVisible();
  await details.getByRole("link", { name: "Simuler une demande de visite" }).click();
  await expect(page).toHaveURL(/\/demo\/nocturne\/contact\?bien=n01$/);
  await expect(page.getByRole("complementary", { name: "Bien sélectionné" })).toContainText("Maison avec piscine");
  await expect(page.getByLabel("Mon projet")).toHaveValue("Demander une visite fictive");
});

test("Aurora Luminance : les catégories filtrent réellement les soins", async ({ page }) => {
  await page.goto("/demo/aurora-luminance/soins");
  await page.waitForLoadState("networkidle");
  const catalog = page.getByRole("region", { name: "Carte des soins" });
  await expect(catalog.locator("article")).toHaveCount(6);
  await page.getByRole("button", { name: "Visage", exact: true }).click();
  await expect(catalog.locator("article")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Visage", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Mains", exact: true }).click();
  await expect(catalog.locator("article")).toHaveCount(1);
  await expect(catalog.getByRole("heading", { name: "Beauté des mains" })).toBeVisible();
  await page.getByRole("button", { name: "Tous", exact: true }).click();
  await expect(catalog.locator("article")).toHaveCount(6);
});

test("Aurora additionne les plats et reprend le service choisi", async ({ page }) => {
  await page.goto("/demo/aurora/carte");
  await expect(page.getByRole("status")).toContainText("Choisissez un plat pour voir le prix.");
  await page.getByRole("combobox", { name: "Entrées", exact: true }).selectOption("Tomates anciennes");
  await page.getByRole("combobox", { name: "Plats", exact: true }).selectOption("Lieu jaune rôti");
  await expect(page.getByRole("status")).toContainText("46 €");
  await expect(page.getByRole("complementary", { name: "Bon de table" })).toContainText("Tomates anciennes");
  await expect(page.getByRole("complementary", { name: "Bon de table" })).toContainText("Lieu jaune rôti");
  await page.getByRole("combobox", { name: "Entrées", exact: true }).selectOption("");
  await expect(page.getByRole("status")).toContainText("32 €");
  await page.getByRole("combobox", { name: "Service à réserver", exact: true }).selectOption("soir");
  await page.getByRole("link", { name: "Choisir une date" }).click();
  await expect(page.locator('select[name="service"]')).toHaveValue("Dîner · 19 h 30");
});

test("Dentala présente les étapes de la première visite et reprend son motif", async ({ page }) => {
  await page.goto("/demo/dentala/cabinet");
  await page.getByRole("button", { name: "2. L’entretien en salle" }).click();
  await expect(page.getByRole("button", { name: "2. L’entretien en salle" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#dentala-visit-stage")).toContainText("Vous exposez le motif");
  await page.getByRole("button", { name: /Continuer · Les prochaines étapes/ }).click();
  await expect(page.getByRole("button", { name: "3. Les prochaines étapes" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Simuler une première visite" }).click();
  await expect(page.getByLabel("Objet de la demande")).toHaveValue("Première visite");
});

test("Nocturne relie un cadrage à sa fiche", async ({ page }) => {
  await page.goto("/demo/nocturne");
  await page.getByRole("button", { name: "Cadrage suivant" }).click();
  await expect(page.locator('[aria-live="polite"]').filter({ hasText: /^Lumière traversante$/ })).toBeVisible();
  await page.getByRole("link", { name: /Voir L’appartement atelier/i }).click();
  await expect(page).toHaveURL(/biens#n02$/);
  await expect(page.locator("article:target")).toContainText("L’appartement atelier");
});
