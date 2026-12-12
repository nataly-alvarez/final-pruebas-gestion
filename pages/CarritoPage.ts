import { expect, type Page } from '@playwright/test';

export class CarritoPage {
  constructor(private readonly page: Page) {}

  async abrir() {
    await this.page.getByTestId('nav-cart').click();
  }

  async verificarCantidad(nombre: string, cantidad: number) {
    const campo = this.filaProducto(nombre).getByTestId('product-quantity');
    await expect(campo).toHaveValue(String(cantidad));
  }

  private filaProducto(nombre: string) {
    const articulo = this.page.getByRole('cell', { name: nombre, exact: true });
    return this.page.getByRole('row').filter({ has: articulo });
  }
}
