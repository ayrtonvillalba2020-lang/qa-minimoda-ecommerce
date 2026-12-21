import { test, expect, type Page } from '@playwright/test';

const checkoutUrl = 'https://minimoda-navy.vercel.app/checkout';

async function completarDatosDePrueba(page: Page, cvv: string) {
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Prueba Automatizada');
  await page.getByRole('textbox', { name: 'Dirección' }).fill('Calle Ficticia 123');
  await page.getByRole('textbox', { name: 'Email' }).fill('qa.minimoda@example.test');
  await page.getByRole('combobox', { name: 'País de envío' }).selectOption({ label: 'Argentina' });
  await page.getByRole('textbox', { name: 'Número de tarjeta' }).fill('4242424242424242');
  await page.getByRole('textbox', { name: 'Vencimiento (MM/AA)' }).fill('12/99');
  const campoCvv = page.getByRole('textbox', { name: 'CVV' });
  await expect(campoCvv).toBeVisible();
  await campoCvv.fill(cvv);
}

test('PAGO-01 confirma la compra con tarjeta de prueba aprobada', async ({ page }) => {
  await page.goto(checkoutUrl);
  await completarDatosDePrueba(page, '123');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  const confirmacion = page.getByRole('status');
  await expect(confirmacion).toContainText(/Compra confirmada\. Orden MM-[\w-]+/);
  await expect(confirmacion).toContainText('Envío a Argentina: $ 3.500.');
  await expect(confirmacion).toContainText('Te enviamos un email de confirmación (ver Bandeja).');
});

test('PAGO-OX rechaza el CVV de dos dígitos y permanece en checkout', async ({ page }) => {
  await page.goto(checkoutUrl);
  await completarDatosDePrueba(page, '12');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  await expect(page.getByRole('alert').filter({ hasText: 'El CVV debe tener 3 o 4 dígitos.' }))
    .toContainText('El CVV debe tener 3 o 4 dígitos.');
  await expect(page).toHaveURL(checkoutUrl);
});
