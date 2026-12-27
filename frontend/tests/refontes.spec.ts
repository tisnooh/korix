import { expect, test } from "@playwright/test";

for (const site of ["pierreligne", "ansebrune"]) {
  test(site + " · comparaison interactive et navigation", async ({page}) => {
    await page.goto("/demo/" + site);
    const version = page.getByRole("complementary", {name:"Comparer les versions"});
    await version.getByText("Avant", {exact:true}).click();
    await expect(page).toHaveURL(new RegExp("/" + site + "/avant$"));
    await expect(page.getByRole("heading", { name: /Bienvenue/ })).toBeVisible();
    await version.getByText("Après", {exact:true}).click();
    await expect(page).toHaveURL(new RegExp("/" + site + "$"));
    await expect(page.getByRole("heading", { name: /Bienvenue/ })).toHaveCount(0);
  });
}

test("Pierre Ligne · sélection du métier, galerie et devis fictif", async ({page}) => {
  await page.goto("/demo/pierreligne");
  await page.getByRole("link", {name:/Rénovation complète/}).click();
  const gallery = page.getByRole("region", {name:"Galerie des chantiers"});
  await expect(gallery).toContainText("Rezé");
  await gallery.getByRole("button", {name:"Chantier suivant"}).click();
  await expect(gallery).toContainText("Orvault");
  await page.getByLabel("Travaux").selectOption({label:"Agencement sur mesure"});
  await page.getByLabel("Commune").selectOption({label:"Orvault"});
  await page.getByLabel("Surface en m²").fill("56");
  await page.getByRole("button", {name:/Simuler la demande/}).click();
  await expect(page.getByRole("status")).toContainText("Agencement sur mesure · Orvault · 56 m²");
});

test("Anse Brune · galerie, capacité, dates et total fictif", async ({page}) => {
  await page.goto("/demo/ansebrune");
  await page.getByRole("button", {name:"Photo suivante"}).click();
  await expect(page.locator("#album")).toContainText("3 / 5");
  await page.getByRole("link", {name:/Choisir la chambre/}).click();
  await page.getByLabel("Arrivée").fill("2099-01-05");
  await page.getByLabel("Départ").fill("2099-01-02");
  const check = page.getByRole("button", {name:"Vérifier la disponibilité"});
  await check.click();
  await expect(page.locator("#sejour").getByRole("alert")).toContainText("après votre arrivée");
  await page.getByLabel("Départ").fill("2099-01-08");
  await page.getByLabel("Voyageurs").selectOption("3");
  await check.click();
  await expect(page.locator("#sejour").getByRole("alert")).toContainText("deux personnes");
  await page.getByLabel("Hébergement").selectOption({label:"Suite Horizon"});
  await check.click();
  await expect(page.getByRole("status")).toContainText("945 €");
  await page.getByRole("button", {name:"Simuler la réservation"}).click();
  await expect(page.getByRole("status")).toContainText("Réservation simulée");
  await page.getByRole("button", {name:"Recommencer"}).click();
  await expect(check).toBeVisible();
});
