import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';

test(qase(1, 'E2E - Compra exitosa de producto en SauceDemo'), async ({ page }) => {
  // 1. Entrar a SauceDemo
  await page.goto('/');

  // 2. Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory/);

  // 3. Verificar botón Add to cart
  await expect(
    page.getByRole('button', { name: 'Add to cart' }).first()
  ).toBeVisible();

  // 4. Agregar producto al carrito
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // 5. Ir al carrito
  await page.locator('[data-test="shopping-cart-link"]').click();

  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
    'Sauce Labs Backpack'
  );

  // 6. Checkout
  await page.locator('[data-test="checkout"]').click();

  await expect(page).toHaveURL(/checkout-step-one/);

  await page.locator('[data-test="firstName"]').fill('Andres');
  await page.locator('[data-test="lastName"]').fill('Huerta');
  await page.locator('[data-test="postalCode"]').fill('64000');

  await page.locator('[data-test="continue"]').click();

  // 7. Validar resumen de compra
  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
    'Sauce Labs Backpack'
  );
  await expect(page.locator('[data-test="total-label"]')).toContainText('Total:');

  // 8. Finalizar compra
  await page.locator('[data-test="finish"]').click();

  // 9. Confirmación final
  await expect(page).toHaveURL(/checkout-complete/);
  await expect(page.locator('[data-test="complete-header"]')).toHaveText(
    'Thank you for your order!'
  );
});