import { test, expect, type Page } from "@playwright/test";

async function order(page: Page, description: string, total: number) {
  await page.getByRole("button", {name:/Ajouter au panier/}).click();
  const panel = page.getByRole("dialog", {name:"Panier"});
  await expect(panel).toContainText(description);
  await panel.getByRole("button", {name:/Ajouter une unité/}).click();
  await expect(panel).toContainText("Total · "+total*2+" €");
  await panel.getByRole("button", {name:/Retirer une unité/}).click();
  await panel.getByText("Passer commande").click();
  await expect(panel).toContainText("Total · "+total+" €");
  await panel.getByRole("combobox").selectOption({index:1});
  await panel.getByText("Confirmer la simulation").click();
  await expect(panel.getByRole("status")).toContainText("Simulation terminée");
  await page.keyboard.press("Escape");
  await expect(panel).not.toBeVisible();
}

test("Pistonelle filtre les compatibilités et montre la pièce sous trois angles", async ({page})=>{
  await page.goto("/demo/pistonelle");
  const diagram = page.getByRole("button",{name:/Vue cotée/});
  await diagram.focus();
  await page.keyboard.press("Enter");
  await expect(diagram).toHaveAttribute("aria-pressed","true");
  await page.getByRole("combobox",{name:"Mon garage"}).selectOption("Nova RS");
  await expect(page.getByText(/Incompatible avec Nova RS/)).toBeVisible();
  await page.getByRole("combobox",{name:"Véhicule",exact:true}).selectOption("Altair GT");
  await page.getByLabel("Catégorie").selectOption("Freinage");
  await page.getByRole("searchbox").fill("PX-410");
  await expect(page.getByRole("status")).toHaveText("1 référence");
  await page.getByRole("link",{name:/PX-410/}).click();
  await page.getByRole("button",{name:"Détail"}).click();
  await expect(page.getByRole("button",{name:"Détail"})).toHaveAttribute("aria-pressed","true");
  await order(page,"Disque rainuré",212);
});

test("Trame Vive conserve couleur et taille dans le panier",async ({page})=>{
  await page.goto("/demo/tramevive");
  await page.getByRole("button",{name:"Rivage"}).click();
  await page.getByRole("link",{name:/Robe Traverse/}).click();
  await page.getByRole("button",{name:"Ciel"}).click();
  await page.getByRole("button",{name:"XS",exact:true}).click();
  await page.getByText("Guide des tailles").click();
  await expect(page.getByText("Tour de poitrine en cm")).toBeVisible();
  await order(page,"Robe Traverse · Ciel · XS",112);
});

test("Brume d’Or relie les notes, la recommandation et le format",async ({page})=>{
  await page.goto("/demo/brumeor");
  await page.getByRole("button",{name:"Parfum suivant"}).click();
  await expect(page.locator("h1")).toHaveText("Rose de minuit");
  await page.getByRole("button",{name:"Fleurs"}).click();
  await page.getByRole("link",{name:/Rose de minuit/}).click();
  await page.getByRole("link",{name:/Oranger amer ↗/}).click();
  await expect(page.getByText("Néroli")).toBeVisible();
  await page.getByRole("button",{name:"100 ml"}).click();
  await order(page,"Oranger amer · 100 ml",175);
});
