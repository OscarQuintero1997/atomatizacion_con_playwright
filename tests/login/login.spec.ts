import { test, expect } from "@playwright/test";

test("login", async ({ page }) => {
  
  await page.goto("http://127.0.0.1:5501/login.html");

  await page.locator('input#username').fill("user");
  await page.locator('input#password').fill("pass");
  await page.locator("//button[@type=\'submit\']").click();

  await page.locator('//button[contains(text(), \'Añadir transacción\')]').click();
  await page.locator('id=date').fill("2022-12-12");
  await page.locator('id=amount').fill("100");
  await page.locator('id=description').fill("Description testing");

  await page.locator("//button[contains(text(), 'Guardar')]").click();

  const actualDate = await page.locator ("//table/tbody/tr[1]/td[1]").textContent();
  const actualAmount = await page.locator ("//table/tbody/tr[1]/td[2]").textContent();
  const actualDescription = await page.locator ("//table/tbody/tr[1]/td[3]").textContent();

  expect(actualDate).toBe("2022-12-12");
  expect(actualAmount).toBe("100");
  expect(actualDescription).toBe("Description testing");


    
  await page.pause();

});
