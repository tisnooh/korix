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

test("Veltrek propose trois vues et une précommande locale",async ({page,isMobile})=>{
  await page.goto("/demo/veltrek");
  await page.getByRole("link",{name:/Choisir mon coloris/}).click();
  for (const name of ["Tamis","Grip","Ensemble","Givre"]){
    const button=page.getByRole("button",{name,exact:true});
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed","true");
  }
  const stage = page.locator("[data-racket-inspection]");
  if (isMobile) {
    await stage.scrollIntoViewIfNeeded();
    const area = (await stage.boundingBox())!;
    const touch = await page.context().newCDPSession(page);
    const y = Math.round(area.y + area.height / 2);
    const x = Math.round(area.x + area.width * 0.8);
    await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{x, y}] });
    await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{x:x - 65, y}] });
    await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{x:x - 140, y}] });
    await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await touch.detach();
  } else {
    await stage.dispatchEvent("pointerdown", {pointerType:"touch", isPrimary:true, clientX:240, clientY:180});
    await stage.dispatchEvent("pointerup", {pointerType:"touch", isPrimary:true, clientX:150, clientY:185});
  }
  await expect(page.getByRole("button",{name:"Tamis",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(page.locator("figcaption")).toContainText("Les perforations du tamis");
  await page.getByLabel("Quantité").selectOption("2");
  await page.getByRole("button",{name:/Simuler la précommande · 330/}).click();
  await expect(page.getByRole("status")).toContainText("2 × V01 Givre");
  await page.getByRole("button",{name:"Recommencer"}).click();
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("Pliheure vérifie les retraits quand un tirage urgent arrive", async ({page}) => {
  await page.goto("/demo/pliheure");
  await page.getByRole("button", {name:"Insérer le tirage urgent"}).click();
  await expect(page.getByLabel("Position dans la file")).toBeFocused();
  await expect(page.getByRole("button", {name:/Marché des fleurs/})).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Échéance 9h45 · 240 min de retard")).toBeVisible();
  await page.getByRole("button", {name:/Passer en premier/}).click();
  await expect(page.getByText("Tous les retraits sont à l’heure. Fin de presse à 13h45.")).toBeVisible();
  await page.getByLabel("Position dans la file").selectOption("2");
  await expect(page.getByText(/1 tirage en retard sur la file/)).toBeVisible();
  await page.getByRole("button", {name:"Réinitialiser"}).click();
  await expect(page.getByRole("button", {name:"Insérer le tirage urgent"})).toBeVisible();
  await expect(page.getByRole("button", {name:/Marché des fleurs/})).toHaveCount(0);
});
