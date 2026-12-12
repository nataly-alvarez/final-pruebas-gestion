import { test } from '../fixtures/toolshop.fixture';

const herramienta = 'Combination Pliers';

// HU07-CP-06 · Eliminar el último producto del carrito.
test('elimina el último producto y deja el carrito vacío', async ({
  catalogo, producto, carrito,
}) => {
  await catalogo.abrirProducto(herramienta);
  await producto.establecerCantidad(2);
  await producto.agregarAlCarrito();
  await carrito.abrir();
  await carrito.verificarCantidad(herramienta, 2);

  await carrito.eliminar(herramienta);
  await carrito.verificarVacio();
});
