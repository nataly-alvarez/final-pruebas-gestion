import { expect, type Page } from '@playwright/test';

export class ProductoPage {
  constructor(private readonly page: Page) {}

  async verificarCantidad(cantidad: number) {
    await expect(this.page.getByTestId('quantity')).toHaveValue(String(cantidad));
  }

  async aumentarCantidad() {
    await this.page.getByTestId('increase-quantity').click();
  }

  async establecerCantidad(cantidad: number) {
    await this.page.getByTestId('quantity').fill(String(cantidad));
  }

  async agregarAlCarrito() {
    await this.page.getByTestId('add-to-cart').click();
  }
}
