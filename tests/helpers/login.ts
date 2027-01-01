import type { Page } from '@playwright/test';
import type { Usuario } from '../data/usuarios';

// Semana 2 — o passo "fazer login" virou uma função reutilizável.
// Antes ele estava copiado em cada teste; agora mora num lugar só.
export async function fazerLogin(page: Page, usuario: Usuario): Promise<void> {
  await page.goto('/');
  await page.getByTestId('username').fill(usuario.nome);
  await page.getByTestId('password').fill(usuario.senha);
  await page.getByTestId('login-button').click();
}
