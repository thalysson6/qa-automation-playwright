import { test, expect } from '@playwright/test';

// Semana 1 — primeiros testes E2E no Sauce Demo (site público de treino)
// Usuário de teste do site: standard_user / secret_sauce

test.describe('Sauce Demo — login e carrinho', () => {
  test('login válido abre a lista de produtos', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('login inválido mostra mensagem de erro', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('senha_errada');
    await page.getByTestId('login-button').click();

    const erro = page.getByTestId('error');
    await expect(erro).toBeVisible();
    await expect(erro).toContainText('Username and password do not match');
    // continua na tela de login
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('adicionar item ao carrinho atualiza o contador', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/inventory\.html/);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    const contadorCarrinho = page.getByTestId('shopping-cart-badge');
    await expect(contadorCarrinho).toBeVisible();
    await expect(contadorCarrinho).toHaveText('1');
  });
});
