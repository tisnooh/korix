import { expect, test } from "@playwright/test";

const endpoint = "**/api/contact";
const projectDescription = "Nous souhaitons présenter notre activité avec un site clair et recevoir davantage de demandes qualifiées.";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("korix-analytics-consent", "refused"));
  await page.route(endpoint, (route) => route.fulfill({ json: { id: "contact-test-id" } }));
  await page.goto("/contact");
});

for (const failure of [
  { name: "un identifiant vide", status: 200, body: '{"id":""}' },
  { name: "une erreur HTTP", status: 503, body: '{"id":"contact-test-id"}' },
  { name: "une réponse incomplète", status: 200, body: '{}' },
  { name: "une réponse nulle", status: 200, body: 'null' },
  { name: "une réponse invalide", status: 200, body: 'not-json' },
]) {
  test(`${failure.name} conserve la demande et permet de réessayer`, async ({ page }) => {
    await page.route(endpoint, (route) => route.fulfill({ status: failure.status, body: failure.body, contentType: "application/json" }));
    await page.getByLabel("Nom", { exact: true }).fill("Camille Martin");
    await page.getByLabel("Entreprise ou activité").fill("Atelier Martin");
    await page.getByLabel("E-mail").fill("camille@example.com");
    await page.getByLabel("Type de projet").selectOption("Site vitrine");
    await page.getByLabel("Budget envisagé").selectOption("1 000 € – 2 000 €");
    await page.getByLabel("Délai souhaité").selectOption("Sous 1 à 2 mois");
    await page.getByRole("textbox", { name: /^Votre projet/ }).fill(projectDescription);
    await page.getByRole("checkbox").check();
    await page.waitForTimeout(3100);
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
    await expect(page.getByText("L’envoi n’a pas abouti. Réessayez dans quelques instants.")).toBeVisible();
    await expect(page.getByTestId("contact-success")).toHaveCount(0);
    await expect(page.getByLabel("Nom", { exact: true })).toHaveValue("Camille Martin");
    await expect(page.getByLabel("E-mail")).toHaveValue("camille@example.com");
    const fallback = page.getByRole("link", { name: "Ouvrir mon application e-mail" });
    await expect(fallback).toHaveAttribute("href", /^mailto:/);
    const draft = new URL((await fallback.getAttribute("href"))!);
    const draftBody = draft.searchParams.get("body");
    for (const value of ["Camille Martin", "Atelier Martin", "camille@example.com", "Site vitrine", "1 000 € – 2 000 €", "Sous 1 à 2 mois", projectDescription]) {
      expect(draftBody).toContain(value);
    }
    await page.route(endpoint, (route) => route.fulfill({ json: { id: "contact-retry-test-id" } }));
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
  const sent = page.waitForRequest(endpoint);
  await page.getByLabel("Nom").fill("Camille Martin");
  await page.getByLabel("Entreprise ou activité").fill("Atelier Martin");
  await page.getByLabel("E-mail").fill("camille@example.com");
  await page.getByLabel(/Téléphone/).fill("+33 6 00 00 00 00");
  await page.getByLabel("Type de projet").selectOption("Site vitrine");
  await page.getByLabel("Budget envisagé").selectOption("1 000 € – 2 000 €");
  await page.getByLabel("Délai souhaité").selectOption("Sous 1 à 2 mois");
  await page.getByRole("textbox", { name: /^Votre projet/ }).fill(projectDescription);
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3100);
  await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.getByTestId("contact-success")).toBeVisible();
  await expect(page.getByText("Merci pour votre confiance.")).toBeVisible();
  const request = await sent;
  expect(request.method()).toBe("POST");
  expect(request.headers()["content-type"]).toContain("application/json");
  expect(request.postDataJSON()).toMatchObject({
    name: "Camille Martin",
    email: "camille@example.com",
    projectType: "Site vitrine",
    consent: true,
    description: projectDescription,
  });
});
