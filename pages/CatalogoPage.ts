import type { Page } from '@playwright/test';

export class CatalogoPage {
  constructor(private readonly page: Page) {}

  async abrirProducto(nombre: string) {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });

    const titulo = this.page.getByRole('heading', { name: nombre, exact: true });
    await this.page.getByRole('link').filter({ has: titulo }).click();
  }
}
