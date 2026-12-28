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
  await page.getByRole("combobox",{name:"Travaux",exact:true}).selectOption({label:"Agencement sur mesure"});
  await page.getByRole("combobox",{name:"Commune",exact:true}).selectOption({label:"Orvault"});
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
  await page.getByRole("combobox",{name:"Voyageurs",exact:true}).selectOption("3");
  await check.click();
  await expect(page.locator("#sejour").getByRole("alert")).toContainText("deux personnes");
  await page.getByRole("combobox",{name:"Hébergement",exact:true}).selectOption({label:"Suite Horizon"});
  await check.click();
  await expect(page.getByRole("status")).toContainText("945 €");
  await page.getByRole("button", {name:"Simuler la réservation"}).click();
  await expect(page.getByRole("status")).toContainText("Réservation simulée");
  await page.getByRole("button", {name:"Recommencer"}).click();
  await expect(check).toBeVisible();
});

test("Pierre Ligne compare le même chantier et reprend ses données dans le devis refondu", async ({ page }) => {
  await page.goto("/demo/pierreligne/avant#chantiers");
  const gallery = page.getByRole("region", { name: "Galerie des chantiers" });
  await gallery.getByRole("button", { name: "Chantier suivant" }).click();
  await expect(gallery).toContainText("Une maison traversante");
  const image = await gallery.getByRole("img").getAttribute("src");
  await gallery.getByRole("link", { name: "Voir le chantier sur le site refondu" }).click();
  await expect(page).toHaveURL(/pierreligne#chantier-reze$/);
  await expect(gallery).toContainText("Une maison traversante");
  await expect(gallery.getByRole("img")).toHaveAttribute("src", image!);
  await gallery.getByRole("link", { name: "Préparer un devis pour ces travaux" }).click();
  await expect(page.getByRole("combobox",{name:"Travaux",exact:true})).toHaveValue("Rénovation complète");
  await expect(page.getByRole("combobox",{name:"Commune",exact:true})).toHaveValue("Rezé");
  await expect(page.getByLabel("Surface en m²")).toHaveValue("76");
  await page.getByRole("button", { name: /Simuler la demande/ }).click();
  await expect(page.getByRole("status")).toContainText("Rénovation complète · Rezé · 76 m²");
});

test("Anse Brune transmet le choix de la suite et conserve les dates saisies", async ({ page }) => {
  await page.goto("/demo/ansebrune/avant#chambres");
  await expect(page.getByRole("heading", { name: "Suite Horizon" })).toBeVisible();
  await page.getByRole("link", { name: "Voir les chambres sur le site refondu" }).click();
  await expect(page).toHaveURL(/ansebrune#chambres$/);
  await page.getByLabel("Arrivée").fill("2099-01-05");
  await page.getByLabel("Départ").fill("2099-01-08");
  await page.getByRole("link", { name: /Choisir la suite/ }).click();
  await expect(page.getByLabel("Arrivée")).toHaveValue("2099-01-05");
  await expect(page.getByLabel("Départ")).toHaveValue("2099-01-08");
  await expect(page.getByRole("combobox",{name:"Hébergement",exact:true})).toHaveValue("1");
  await page.getByRole("button", { name: "Vérifier la disponibilité" }).click();
  await expect(page.getByRole("status")).toContainText("945 €");
  await page.getByRole("button", { name: "Simuler la réservation" }).click();
  await expect(page.getByRole("status")).toContainText("Aucune réservation réelle ni donnée envoyée.");
});
