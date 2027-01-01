import { test, expect } from '@playwright/test';
import { usuarioPadrao, usuarioSenhaErrada, usuarioBloqueado } from './data/usuarios';
import { fazerLogin } from './helpers/login';

// Sauce Demo (site público de treino) — login e carrinho
// Semana 1: primeiros testes. Semana 2: dados separados + função de login.

test.describe('Sauce Demo — login e carrinho', () => {
  test('login válido abre a lista de produtos', async ({ page }) => {
    await fazerLogin(page, usuarioPadrao);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('login inválido mostra mensagem de erro', async ({ page }) => {
    await fazerLogin(page, usuarioSenhaErrada);

    const erro = page.getByTestId('error');
    await expect(erro).toBeVisible();
    await expect(erro).toContainText('Username and password do not match');
    // continua na tela de login
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('adicionar item ao carrinho atualiza o contador', async ({ page }) => {
    await fazerLogin(page, usuarioPadrao);
    await expect(page).toHaveURL(/inventory\.html/);

    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

    const contadorCarrinho = page.getByTestId('shopping-cart-badge');
    await expect(contadorCarrinho).toBeVisible();
    await expect(contadorCarrinho).toHaveText('1');
  });

  // Semana 3 — teste 4: sair da conta (logout)
  test('logout volta para a tela de login', async ({ page }) => {
    await fazerLogin(page, usuarioPadrao);
    await expect(page).toHaveURL(/inventory\.html/);

    // abre o menu (botão de 3 risquinhos, no canto esquerdo)
    await page.locator('#react-burger-menu-btn').click();

    // espera o menu abrir de verdade antes de clicar
    // (sem essa espera, o teste às vezes clica com o menu ainda fechado)
    await expect(page.locator('.bm-menu-wrap')).toHaveAttribute('aria-hidden', 'false');

    const botaoLogout = page.locator('#logout_sidebar_link');
    await expect(botaoLogout).toBeVisible();
    await botaoLogout.click();

    // voltou pra tela de login: o botão de entrar aparece de novo
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  // Semana 3 — teste 5: tirar o item do carrinho
  test('remover item do carrinho some com o contador', async ({ page }) => {
    await fazerLogin(page, usuarioPadrao);
    await expect(page).toHaveURL(/inventory\.html/);

    // coloca o item no carrinho
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    const contadorCarrinho = page.getByTestId('shopping-cart-badge');
    await expect(contadorCarrinho).toHaveText('1');

    // tira o item do carrinho
    await page.getByTestId('remove-sauce-labs-bike-light').click();

    // o contador some da tela
    await expect(contadorCarrinho).toBeHidden();
  });

  // Semana 3 — teste 6: ordenar produtos do mais barato pro mais caro
  test('ordenar por menor preço mostra o item mais barato primeiro', async ({ page }) => {
    await fazerLogin(page, usuarioPadrao);
    await expect(page).toHaveURL(/inventory\.html/);

    // escolhe "Price (low to high)" na caixinha de ordenação
    await page.getByTestId('product-sort-container').selectOption('lohi');

    // o primeiro produto da lista tem que ser o mais barato da loja
    const primeiroProduto = page.locator('.inventory_item_name').first();
    await expect(primeiroProduto).toHaveText('Sauce Labs Onesie');
  });

  // Semana 3 — teste 7: usuário bloqueado não entra, mesmo com a senha certa
  test('usuário bloqueado mostra mensagem de bloqueio', async ({ page }) => {
    await fazerLogin(page, usuarioBloqueado);

    const erro = page.getByTestId('error');
    await expect(erro).toBeVisible();
    await expect(erro).toContainText('Sorry, this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});
