import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async iniciarSesion(correo: string, contrasena: string) {
    await this.page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
    await this.page.getByTestId('email').fill(correo);
    await this.page.getByTestId('password').fill(contrasena);
    await this.page.getByTestId('login-submit').click();

    await expect(this.page).toHaveURL(/\/account\/?$/);
    await expect(this.page.getByTestId('nav-menu')).toBeVisible();
  }
}
