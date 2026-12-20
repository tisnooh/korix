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
      const process = page.getByRole("region", { name: /première discussion/i });
      await expect(process.getByRole("listitem")).toHaveCount(4);
      const textAndNodes = await process.locator(".process-node, h3, li p").all();
      expect(textAndNodes).toHaveLength(12);
      for (const element of textAndNodes) {
        await expect(element).toHaveCSS("opacity", "1");
      }
    } finally {
      await page.close();
    }
  });
});
