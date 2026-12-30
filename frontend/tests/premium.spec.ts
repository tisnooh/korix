import { expect, test } from "@playwright/test";

const pagesWithHalo = [
  "/services",
  "/services/site-vitrine-sur-mesure",
  "/services/site-e-commerce",
  "/services/landing-page",
  "/services/refonte-strategique",
  "/realisations",
  "/a-propos",
];

test.describe("gabarits de la vitrine", () => {
  test("la scène encadre les démos sans repousser le premier titre", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const hero = page.getByRole("region", { name: /des sites qui donnent envie/i });
    const scene = hero.locator(".studio-observatory");
    const copy = hero.locator(".hero-copy");
    const earth = scene.locator(".hero-planet");
    await expect(hero.getByRole("link", { name: "Ouvrir la démo de Nocturne" })).toHaveAttribute("href", "/demo/nocturne");
    await expect(earth).toHaveCSS("animation-name", "none");

    const sceneBox = await scene.boundingBox();
    const copyBox = await copy.boundingBox();
    expect(sceneBox).not.toBeNull();
    expect(copyBox).not.toBeNull();
    expect(copyBox!.y).toBeLessThan(260);
    if (page.viewportSize()!.width > 899) {
      expect(sceneBox!.x).toBeGreaterThanOrEqual(copyBox!.x + copyBox!.width - 1);
    } else {
      expect(sceneBox!.y).toBeGreaterThanOrEqual(copyBox!.y + copyBox!.height - 1);
    }

    const gallery = page.locator("#realisations");
    expect(await gallery.evaluate((section) => section.previousElementSibling?.id)).toBe("top");
    const horizon = page.locator("#contact .contact-planet");
    await horizon.scrollIntoViewIfNeeded();
    await expect(horizon).toHaveCSS("transform", "none");
    await expect(horizon).toHaveCSS("transition-property", "all");
    await expect(horizon.locator(".studio-horizon-surface")).toHaveCSS("display", "none");
  });

  test("les exemples et les premiers champs sont accessibles dès l’ouverture sur mobile", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-mobile", "Cette vérification concerne le premier écran mobile.");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/services/site-e-commerce");
    const example = page.getByRole("heading", { name: "Trois catalogues à essayer" });
    await expect(example).toBeInViewport();
    await expect(page.getByRole("link", { name: /Pistonelle/ }).first()).toHaveAttribute("href", "/demo/pistonelle");

    await page.goto("/realisations/immobilier-nocturne");
    await expect(page.getByRole("link", { name: "Visiter la démo" })).toBeInViewport();

    await page.goto("/contact");
    const name = page.getByLabel("Nom", { exact: true });
    await expect(name).toBeInViewport();
    await expect(page.getByRole("link", { name: "Coordonnées directes" })).toHaveAttribute("href", "#coordonnees");
  });

  test("l’horizon se lève une seule fois à l’approche du pied de page", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const horizon = page.locator(".studio-contact-outro .contact-planet");
    const surface = horizon.locator(".studio-horizon-surface");
    await expect(horizon).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 18)");
    await page.locator(".studio-horizon-trigger").scrollIntoViewIfNeeded();
    await expect(horizon).toHaveCSS("transition-property", "transform, opacity");
    await expect(horizon).toHaveCSS("transform", "none");
    await expect(surface).toHaveAttribute("data-ready", "");
    await expect(surface).toHaveAttribute("data-running", "");
    const rotation = async () => (await page.locator(".studio-horizon-trigger").screenshot()).toString("base64");
    const firstFrame = await rotation();
    await expect.poll(rotation).not.toBe(firstFrame);

    await page.getByRole("heading", { level: 1 }).scrollIntoViewIfNeeded();
    await expect(horizon).not.toHaveAttribute("data-horizon-visible", "");
    await horizon.scrollIntoViewIfNeeded();
    await expect(horizon).toHaveCSS("transform", "none");
  });

  test("la pause immobilise la Terre, la fenêtre Nocturne et l’horizon", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const scene = page.locator(".studio-observatory");
    const pause = scene.getByRole("checkbox", { name: "Pause des animations" });
    const earth = scene.locator(".hero-planet");
    const window = scene.locator(".studio-view-front");
    await expect(earth).toHaveCSS("animation-play-state", "running");
    await pause.focus();
    await pause.press("Space");
    await expect(earth).toHaveCSS("animation-play-state", "paused");
    await expect(window).toHaveCSS("animation-play-state", "paused");
    const horizon = page.locator(".studio-contact-outro .contact-planet");
    await page.locator(".studio-horizon-trigger").scrollIntoViewIfNeeded();
    await expect(horizon).toHaveAttribute("data-horizon", "revealed");
    await expect(horizon).toHaveCSS("transform", "none");
    await expect(horizon).toHaveCSS("transition-duration", "0s");
    const surface = horizon.locator(".studio-horizon-surface");
    await expect(surface).toHaveAttribute("data-ready", "");
    await expect(surface).not.toHaveAttribute("data-running", "");
    await pause.press("Space");
    await expect(earth).toHaveCSS("animation-play-state", "running");
  });

  for (const width of [390, 768, 1440]) {
    test(`les halos restent dans la page à ${width} px`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desktop", "Les trois largeurs sont couvertes dans Chromium.");
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
      for (const path of pagesWithHalo) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        const overflow = await page.evaluate(async () => {
          await document.fonts.ready;
          const root = document.documentElement;
          return root.scrollWidth - root.clientWidth;
        });
        expect(overflow, path).toBeLessThanOrEqual(0);
      }
    });
  }

  test("les étapes restent lisibles sans JavaScript", async ({ browser, baseURL }, testInfo) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: testInfo.project.use.viewport });
    try {
      await page.goto(baseURL!, { waitUntil: "domcontentloaded" });
      const process = page.getByRole("region", { name: /de l’idée au site/i });
      await expect(process.getByRole("listitem")).toHaveCount(4);
      const textAndNodes = await process.locator(".studio-step-number, h3, li p").all();
      expect(textAndNodes).toHaveLength(12);
      for (const element of textAndNodes) {
        await expect(element).toHaveCSS("opacity", "1");
      }
    } finally {
      await page.close();
    }
  });
});
