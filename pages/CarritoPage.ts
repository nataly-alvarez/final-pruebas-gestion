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

  async eliminar(nombre: string) {
    // Toolshop muestra la X como un enlace sin nombre accesible.
    await this.filaProducto(nombre).locator('a.btn-danger').click();
  }

  async verificarVacio() {
    await expect(this.page.getByText(/carrito est[aá] vac[ií]o|cart is empty/i)).toBeVisible();
    await expect(this.page.getByTestId('product-title')).toHaveCount(0);
    await expect(this.page.getByTestId('cart-total')).toHaveCount(0);
    await expect(this.page.getByTestId('cart-quantity')).toHaveCount(0);
  }

  private filaProducto(nombre: string) {
    const articulo = this.page.getByRole('cell', { name: nombre, exact: true });
    return this.page.getByRole('row').filter({ has: articulo });
  }
}
