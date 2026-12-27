import { expect,test } from "@playwright/test";

test("Pliheure recalcule les horaires, réinitialise et simule un abonnement",async ({page})=>{
  await page.goto("/demo/pliheure");
  await expect(page.getByText("10h00 – 12h00")).toBeVisible();
  await page.getByRole("button",{name:/Passer en premier/}).click();
  await expect(page.getByText("8h30 – 10h30")).toBeVisible();
  await page.getByRole("button",{name:/Au milieu/}).click();
  await expect(page.getByText("10h00 – 12h00")).toBeVisible();
  await page.getByRole("button",{name:/Passer en premier/}).click();
  await page.getByRole("button",{name:/Jazz au quai/}).click();
  await expect(page.getByText("10h30 – 12h00")).toBeVisible();
  await page.getByRole("button",{name:"Réinitialiser"}).click();
  await expect(page.getByText("10h00 – 12h00")).toBeVisible();
  await page.getByRole("button",{name:/Solo/}).click();
  await page.getByRole("button",{name:/Simuler l’inscription Solo/}).click();
  await expect(page.getByRole("status")).toContainText("Inscription Solo simulée");
  await page.locator("summary").first().click();
  await expect(page.locator("details[open]")).toHaveCount(1);
});

test("Veltrek propose trois vues et une précommande locale",async ({page})=>{
  await page.goto("/demo/veltrek");
  await page.getByRole("link",{name:/Choisir mon coloris/}).click();
  for (const name of ["Tamis","Grip","Ensemble","Givre"]){
    const button=page.getByRole("button",{name,exact:true});
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed","true");
  }
  await page.getByLabel("Quantité").selectOption("2");
  await page.getByRole("button",{name:/Simuler la précommande · 330/}).click();
  await expect(page.getByRole("status")).toContainText("2 × V01 Givre");
  await page.getByRole("button",{name:"Recommencer"}).click();
  await expect(page.getByRole("status")).toHaveCount(0);
});
