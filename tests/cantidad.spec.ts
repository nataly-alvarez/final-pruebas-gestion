import { test } from '../fixtures/toolshop.fixture';

const herramienta = 'Combination Pliers';

// HU07-CP-03 · Aumentar de una a dos unidades en la ficha.
test('aumenta la cantidad y agrega las dos unidades al carrito', async ({
  catalogo, producto, carrito,
}) => {
  await catalogo.abrirProducto(herramienta);
  await producto.verificarCantidad(1);
  await producto.aumentarCantidad();
  await producto.verificarCantidad(2);

  await producto.agregarAlCarrito();
  await carrito.abrir();
  await carrito.verificarCantidad(herramienta, 2);
});
