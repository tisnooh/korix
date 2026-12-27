import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
  await page.route("https://formsubmit.co/ajax/**", (route) => route.fulfill({ json: { success: true } }));
  await page.goto("/contact");
});

for (const failure of [
  { name: "refus", status: 200, body: '{"success":false}' },
  { name: "erreur HTTP", status: 503, body: '{"success":true}' },
  { name: "réponse incomplète", status: 200, body: '{}' },
  { name: "réponse nulle", status: 200, body: 'null' },
  { name: "réponse invalide", status: 200, body: 'not-json' },
]) {
  test(`un ${failure.name} conserve la demande et permet de réessayer`, async ({ page }) => {
    await page.route("https://formsubmit.co/ajax/**", (route) => route.fulfill({ status: failure.status, body: failure.body, contentType: "application/json" }));
    await page.getByLabel("Nom", { exact: true }).fill("Camille Martin");
    await page.getByLabel("Entreprise ou activité").fill("Atelier Martin");
    await page.getByLabel("E-mail").fill("camille@example.com");
    await page.getByLabel("Type de projet").selectOption("Site vitrine");
    await page.getByLabel("Budget envisagé").selectOption("1 000 € – 2 000 €");
    await page.getByLabel("Délai souhaité").selectOption("Sous 1 à 2 mois");
    await page.getByRole("textbox", { name: /^Votre projet/ }).fill("Nous souhaitons présenter notre activité avec un site clair et recevoir davantage de demandes qualifiées.");
    await page.getByRole("checkbox").check();
    await page.waitForTimeout(3100);
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
    await expect(page.getByText("L’envoi n’a pas abouti. Réessayez dans quelques instants.")).toBeVisible();
    await expect(page.getByTestId("contact-success")).toHaveCount(0);
    await expect(page.getByLabel("Nom", { exact: true })).toHaveValue("Camille Martin");
    await expect(page.getByLabel("E-mail")).toHaveValue("camille@example.com");
    await page.route("https://formsubmit.co/ajax/**", (route) => route.fulfill({ json: { success: "true" } }));
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
    await expect(page.getByTestId("contact-success")).toBeVisible();
  });
}

test("le formulaire signale clairement les erreurs", async ({ page }) => {
  await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.getByText("Vérifiez les champs signalés avant l’envoi.")).toBeVisible();
  await expect(page.getByText("Indiquez votre nom complet.")).toBeVisible();
  await expect(page.locator('[name="name"]')).toBeFocused();
});

test("une demande complète atteint le service d'envoi de test", async ({ page }) => {
  const sent = page.waitForRequest("https://formsubmit.co/ajax/**");
  await page.getByLabel("Nom").fill("Camille Martin");
  await page.getByLabel("Entreprise ou activité").fill("Atelier Martin");
  await page.getByLabel("E-mail").fill("camille@example.com");
  await page.getByLabel(/Téléphone/).fill("+33 6 00 00 00 00");
  await page.getByLabel("Type de projet").selectOption("Site vitrine");
  await page.getByLabel("Budget envisagé").selectOption("1 000 € – 2 000 €");
  await page.getByLabel("Délai souhaité").selectOption("Sous 1 à 2 mois");
  await page.getByRole("textbox", { name: /^Votre projet/ }).fill("Nous souhaitons présenter notre activité avec un site clair et recevoir davantage de demandes qualifiées.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3100);
  await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.getByTestId("contact-success")).toBeVisible();
  await expect(page.getByText("Merci pour votre confiance.")).toBeVisible();
  const payload = new URLSearchParams((await sent).postData() || "");
  expect(payload.get("name")).toBe("Camille Martin");
  expect(payload.get("email")).toBe("camille@example.com");
  expect(payload.get("projectType")).toBe("Site vitrine");
});
