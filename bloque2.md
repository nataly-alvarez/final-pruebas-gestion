# Bloque 2 · Exploración y diseño de pruebas

## HU-07 · Encontrar productos y gestionar el carrito

Como cliente registrado de Toolshop, quiero encontrar productos, agregarlos al carrito, cambiar sus cantidades y eliminarlos, para comprar exactamente lo que necesito.

**Ambiente de prueba.** Toolshop v5.0 con errores, consultado el 12 de diciembre de 2026. La primera exploración se hizo como visitante. Después se verificó el inicio de sesión con una cuenta de prueba y se repitieron los fallos de selección de cantidad, confirmación, importes, eliminación y límite. Las capturas muestran la exploración como visitante y los informes indican qué hallazgos se repitieron con sesión iniciada. [Toolshop con errores](https://with-bugs.practicesoftwaretesting.com/)

**Base del diseño.** Los criterios vienen del enunciado del parcial. Usé la estructura de casos de prueba de la presentación `Tipos de pruebas.pptx` de `Informacion/`. Los nombres de productos, precios y resultados observados salen de la aplicación. Los precios se escriben con el formato que muestra Toolshop.

## 1. Preguntas al Product Owner

| Criterio                          | Preguntas para aclarar el comportamiento esperado                                                                                                                                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CA-01 · Orden y filtro            | ¿Qué opciones de ordenamiento deben estar disponibles? ¿El orden cubre todas las páginas? ¿Los extremos del rango se incluyen y qué mensaje se muestra si no hay coincidencias?                                                                     |
| CA-02 · Elegir cantidad y agregar | Si el producto ya está en el carrito y se vuelve a agregar, ¿se suman las unidades nuevas a las existentes o se reemplaza la cantidad? ¿Se debe poder escribir la cantidad y ajustarla con los botones?                                             |
| CA-03 · Confirmación              | ¿Cómo se confirma que se añadió el producto? ¿La confirmación debe indicar el nombre y la cantidad? ¿Qué texto se espera cuando el producto no se puede agregar?                                                                                    |
| CA-04 · Indicador del carrito     | ¿El número representa la suma de unidades o la cantidad de productos distintos? ¿Cuándo se actualiza? ¿Qué muestra el icono cuando el carrito queda vacío?                                                                                          |
| CA-05 · Precios e importes        | ¿Qué debe incluir el total del carrito, solo la suma de los productos o también descuentos, impuestos y envío? ¿Al cambiar una cantidad, el recálculo y el guardado se hacen al salir del campo, al presionar Enter o mediante otra acción?         |
| CA-06 · Eliminar                  | ¿La eliminación es inmediata o requiere confirmación? ¿Qué estado y qué acciones deben quedar disponibles al eliminar la última línea?                                                                                                              |
| CA-07 · Límite                    | ¿Cuál es el máximo por producto? ¿Es fijo, depende del inventario o también existe un máximo por carrito? ¿Qué debe pasar al excederlo, rechazar el intento o ajustar la cantidad con aviso? ¿Se aplica el mismo límite al editar desde el carrito? |

## 2. Casos de prueba

Para ejecutar cada caso, inicia sesión con tu propia cuenta en la versión con errores. Usa un carrito independiente por caso o asegúrate de llevarlo al estado inicial indicado. Esto importa porque durante la exploración la X del carrito no eliminó la fila.

| Criterio                                   | Casos                              |
| ------------------------------------------ | ---------------------------------- |
| CA-01 · Ordenar y filtrar por precio       | HU07-CP-01, HU07-CP-02             |
| CA-02 · Elegir cantidad y agregar          | HU07-CP-03, HU07-CP-04             |
| CA-03 · Confirmar el agregado              | HU07-CP-04                         |
| CA-04 · Reflejar los productos en el icono | HU07-CP-04, HU07-CP-06, HU07-CP-08 |
| CA-05 · Mostrar precios y total            | HU07-CP-05, HU07-CP-08             |
| CA-06 · Eliminar productos                 | HU07-CP-06                         |
| CA-07 · Aplicar un máximo razonable        | HU07-CP-07                         |

### HU07-CP-01 · Ordenar de menor a mayor por precio

- **Tipo y criterio.** Positivo, CA-01.
- **Precondiciones.** Catálogo abierto, sin búsqueda ni filtros aplicados, con productos de precios diferentes.
- **Datos.** Opción `Price (Low - High)`.

1. Abre el catálogo y localiza el selector de orden.
2. Selecciona `Price (Low - High)` y espera a que el catálogo termine de actualizarse.
3. Lee los precios de las tarjetas en el orden en que aparecen, de izquierda a derecha y de arriba abajo.

**Resultado esperado.** Cada precio es mayor o igual al anterior. Los precios iguales pueden quedar juntos en cualquier orden mientras se confirma el criterio de desempate.

### HU07-CP-02 · Filtrar un rango sin productos elegibles

- **Tipo y criterio.** Negativo, CA-01.
- **Precondiciones.** Catálogo abierto, selector de orden sin selección y demás filtros limpios. Los datos de prueba no incluyen productos entre $0.00 y $1.00.
- **Datos.** Rango de precio 0–1.

1. En `Price Range`, enfoca el control de máximo y pulsa la tecla Inicio (`Home`).
2. Verifica que la etiqueta del rango muestre `0 - 1`.
3. Espera a que termine de actualizarse el catálogo y revisa las tarjetas visibles.

**Resultado esperado.** El catálogo queda sin productos y muestra un estado vacío. Cada tarjeta que aparezca debe pertenecer al rango elegido.

### HU07-CP-03 · Aumentar de una a dos unidades en la ficha

- **Tipo y criterio.** Positivo, CA-02.
- **Precondiciones.** Ficha de `Combination Pliers` abierta, producto disponible y cantidad inicial 1.
- **Datos.** Cantidad inicial 1, un clic en `+`.

1. Verifica que el campo de cantidad muestre 1.
2. Pulsa `+` una vez.
3. Lee la cantidad que queda visible en el campo.

**Resultado esperado.** La cantidad cambia a 2 y el cliente puede agregar esa cantidad al carrito.

### HU07-CP-04 · Agregar dos unidades y recibir confirmación

- **Tipo y criterios.** Positivo, CA-02, CA-03 y CA-04.
- **Precondiciones.** Carrito vacío y `Combination Pliers` disponible.
- **Datos.** `Combination Pliers`, precio unitario $14.15, cantidad 2.

1. Abre la ficha de `Combination Pliers` y escribe 2 en el campo de cantidad.
2. Pulsa `Add to cart` y lee el aviso que aparece.
3. Revisa el contador del icono. Abre el carrito y comprueba el producto y la cantidad de la fila.

**Resultado esperado.** Aparece una confirmación de agregado. El carrito contiene una fila de `Combination Pliers` con dos unidades y el contador muestra 2 bajo la regla provisional de unidades.

### HU07-CP-05 · Mostrar los importes del carrito y recalcular al editar una cantidad

- **Tipo y criterio.** Positivo, CA-05. También cubre la edición de cantidades pedida por HU-07.
- **Precondiciones.** Carrito abierto con dos unidades de `Combination Pliers` y sin otros productos ni cargos en el carrito.
- **Datos.** Precio unitario $14.15, cantidad inicial 2, cantidad nueva 3.

1. En la fila, verifica el precio unitario, la cantidad y el subtotal. Revisa el total general.
2. Edita `Quantity` a 3 y pulsa Tab para salir del campo.
3. Revisa el subtotal y el total después del cambio. Recarga la página y vuelve a leer la cantidad.

**Resultado esperado.** Con dos unidades, la fila y el total muestran $28.30. Con tres unidades, ambos muestran $42.45. La cantidad guardada sigue siendo 3 al recargar. El paso de salir del campo queda sujeto a la confirmación del Product Owner sobre cómo guardar el cambio.

### HU07-CP-06 · Eliminar el último producto del carrito

- **Tipo y criterios.** Positivo, CA-04 y CA-06.
- **Precondiciones.** Carrito abierto con una sola fila de producto.
- **Datos.** `Combination Pliers`, cantidad 2.

1. Ubica la fila de `Combination Pliers`.
2. Pulsa la X roja de esa fila. Si aparece una confirmación, acepta la eliminación.
3. Revisa la fila, el estado del carrito y el indicador de la cabecera.

**Resultado esperado.** La fila desaparece, el carrito queda vacío y no conserva importe pendiente. El icono refleja que el carrito está vacío.

### HU07-CP-07 · Intentar superar el límite anunciado

- **Tipo y criterio.** Negativo, CA-07.
- **Precondiciones.** La ficha de `Combination Pliers` está disponible y el carrito ya contiene dos unidades de ese producto.
- **Datos.** Cantidad solicitada 100. Para esta ejecución, 99 fue el máximo que anunció la ficha.

1. Abre la ficha de `Combination Pliers`.
2. Escribe 100 en la cantidad y pulsa `Add to cart`.
3. Lee los avisos y la cantidad que queda en la ficha.
4. Abre el carrito y verifica la cantidad real de la fila.

**Resultado esperado.** La cantidad guardada respeta el máximo y coincide con lo que comunica la interfaz. Si la operación se rechaza, se conservan las dos unidades previas. Si la regla permite ajustar, el cliente recibe un aviso que indica la cantidad aplicada y confirma el cambio.

### HU07-CP-08 · Mostrar el contador y el total para dos productos diferentes

- **Tipo y criterios.** Positivo, CA-04 y CA-05.
- **Precondiciones.** Ambos productos disponibles. El carrito contiene una unidad de `Combination Pliers` y ninguna unidad de `Pliers`.
- **Datos.** Una unidad de `Combination Pliers` a $14.15 y tres unidades de `Pliers` a $12.01 cada una.

1. Abre la ficha de `Pliers`, escribe 3 y pulsa `Add to cart`.
2. Revisa el número en el icono del carrito.
3. Abre el carrito y verifica que haya dos filas distintas, con las cantidades y precios indicados.
4. Comprueba el total general.

**Resultado esperado.** El icono muestra 4 unidades bajo la regla provisional. El carrito conserva una unidad de `Combination Pliers`, incorpora tres de `Pliers` y muestra un total de $50.18, que corresponde a $14.15 más 3 × $12.01.

## 3. Resultados de la exploración

| Caso       | Resultado observado                                                                                                            | Evidencia o alcance                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| HU07-CP-01 | Falló. El orden ascendente mostró primero $125.23, $119.24 y $100.79.                                                          | Exploración como visitante. HU07-BUG-01.                                       |
| HU07-CP-02 | Falló. El rango 0–1 mostró tarjetas fuera del intervalo.                                                                       | Exploración como visitante. HU07-BUG-02.                                       |
| HU07-CP-03 | Falló. Pulsar `+` no cambió la cantidad.                                                                                       | Repetido con sesión iniciada. HU07-BUG-03.                                     |
| HU07-CP-04 | Falló la confirmación. Con la cuenta iniciada, el producto se agregó con dos unidades y salió un aviso de error.               | Repetido con sesión iniciada. HU07-BUG-08 muestra el mismo fallo con `Pliers`. |
| HU07-CP-05 | Falló. El subtotal fue $00.00. Al editar a tres unidades, el total quedó en $28.30 y la cantidad volvió a dos al recargar.     | Repetido con sesión iniciada. HU07-BUG-04 y HU07-BUG-05.                       |
| HU07-CP-06 | Falló. La X dejó la fila y el total en el carrito.                                                                             | Repetido con sesión iniciada. HU07-BUG-06.                                     |
| HU07-CP-07 | Falló la coherencia del aviso. La cantidad quedó en 99 y el carrito cambió aunque se mostró un error.                          | Repetido con sesión iniciada. HU07-BUG-07.                                     |
| HU07-CP-08 | El contador, las dos filas, las cantidades y el total general coincidieron con lo esperado. El agregado mostró un falso error. | Exploración como visitante. HU07-BUG-08.                                       |

## 4. Reportes de errores

### HU07-BUG-01 · El orden ascendente por precio muestra primero los productos más caros

**Caso y criterio.** HU07-CP-01, CA-01.

1. Abre el catálogo con el orden inicial.
2. Selecciona `Price (Low - High)`.
3. Espera a que se actualice el listado y observa los precios de las primeras tres tarjetas.

**Resultado esperado.** El catálogo ordena los precios de menor a mayor.

**Resultado obtenido.** Con la opción ascendente seleccionada, las primeras tarjetas muestran `Cordless Drill 20V` a $125.23, `Cordless Drill 18V` a $119.24 y `Random Orbit Sander` a $100.79, en ese orden.

![Orden de menor a mayor seleccionado con tres precios visibles en orden descendente](evidencias/HU07-BUG-01-orden-precio.jpg)

### HU07-BUG-02 · El filtro de precio muestra productos fuera del rango 0–1

**Caso y criterio.** HU07-CP-02, CA-01.

1. En el catálogo, deja el selector de orden sin selección.
2. Enfoca el tirador de máximo en `Price Range` y pulsa Inicio (`Home`) hasta que se muestre `0 - 1`.
3. Espera a que se actualice el catálogo y revisa los precios de las tarjetas.

**Resultado esperado.** Solo se muestran productos cuyo precio está entre $0.00 y $1.00. Si ninguno cumple, se muestra el estado vacío.

**Resultado obtenido.** Con `0 - 1` visible, el catálogo muestra `Combination Pliers` a $14.15, `Pliers` a $12.01 y `Bolt Cutters` a $48.41.

![Selector con rango 0–1 y productos con precios por encima de 1](evidencias/HU07-BUG-02-filtro-precio.jpg)

### HU07-BUG-03 · El botón + no aumenta la cantidad seleccionada en la ficha

**Caso y criterio.** HU07-CP-03, CA-02.

1. Abre `Combination Pliers` y confirma que la cantidad inicial sea 1.
2. Pulsa `+` una vez y revisa la cantidad.
3. Para repetir, escribe 2 en el campo y vuelve a pulsar `+`.

**Resultado esperado.** La primera pulsación cambia la cantidad de 1 a 2. En la segunda comprobación, debe pasar de 2 a 3.

**Resultado obtenido.** El primer intento dejó el valor en 1 y el segundo en 2. Con sesión iniciada también quedó en 1 tras la primera pulsación.

![Ficha de Combination Pliers con cantidad 2 después de pulsar el botón más](evidencias/HU07-BUG-03-boton-cantidad.jpg)

### HU07-BUG-04 · La fila del carrito muestra un subtotal de $00.00

**Caso y criterio.** HU07-CP-05, CA-05.

1. Con un carrito vacío, abre `Combination Pliers` y escribe 2.
2. Pulsa `Add to cart` y abre el icono del carrito.
3. Compara la cantidad, el precio unitario y el subtotal de esa fila.

**Resultado esperado.** Con dos unidades a $14.15, el subtotal de la fila y el total general son $28.30.

**Resultado obtenido.** El subtotal de la fila muestra $00.00 y el total general sí muestra $28.30.

![Carrito con dos unidades, precio unitario de $14.15, subtotal de $00.00 y total de $28.30](evidencias/HU07-BUG-04-subtotal-carrito.jpg)

### HU07-BUG-05 · Cambiar la cantidad en el carrito deja el total anterior y el cambio se pierde al recargar

**Caso y criterio.** HU07-CP-05, CA-05 y edición de cantidades de HU-07.

1. Abre un carrito que contenga dos unidades de `Combination Pliers`, con un total de $28.30.
2. En `Quantity`, reemplaza 2 por 3 y pulsa Tab.
3. Verifica el total general. Recarga el carrito y vuelve a leer la cantidad.

**Resultado esperado.** Al confirmar el cambio, el total pasa a $42.45 y la cantidad 3 se conserva al recargar. La interfaz debe indicar cualquier acción adicional necesaria para guardar.

**Resultado obtenido.** El campo mostró 3 tras salir de él, pero el total quedó en $28.30. Al recargar, la cantidad volvió a 2.

![Cantidad editada a tres unidades con el total anterior de $28.30](evidencias/HU07-BUG-05-total-sin-recalcular.jpg)

### HU07-BUG-06 · La X no elimina el último producto del carrito

**Caso y criterio.** HU07-CP-06, CA-06.

1. Abre un carrito con dos unidades de `Combination Pliers` como única fila.
2. Pulsa la X roja al final de esa fila.
3. Revisa la fila, la cantidad y el total que quedan visibles.

**Resultado esperado.** El producto se elimina y el carrito queda vacío.

**Resultado obtenido.** Tras pulsar la X, la fila siguió visible con dos unidades y el total quedó en $28.30.

![Fila de Combination Pliers aún visible después de pulsar su X roja](evidencias/HU07-BUG-06-eliminacion-carrito.jpg)

### HU07-BUG-07 · El carrito cambia a 99 unidades aunque se muestra un error al intentar agregar 100

**Caso y criterios.** HU07-CP-07, CA-03 y CA-07.

1. Deja dos unidades de `Combination Pliers` en el carrito.
2. Abre la ficha del mismo producto, escribe 100 y pulsa `Add to cart`.
3. Lee los avisos. Abre el carrito y comprueba si cambió la cantidad.

**Resultado esperado.** La interfaz comunica un resultado coherente. Si rechaza el intento, deja el carrito como estaba. Si la regla permite ajustar al máximo, informa que aplicó el ajuste y confirma qué quedó agregado.

**Resultado obtenido.** La ficha ajustó el campo a 99 y mostró `You can order at most 99 of this product.` junto con `Oeps, something went wrong.`. El carrito cambió a 99 unidades y el total pasó a $1,400.85.

![Aviso de máximo y mensaje de error en la ficha, con el campo ajustado a 99](evidencias/HU07-BUG-07-aviso-limite.jpg)

![Carrito modificado a 99 unidades pese al error mostrado](evidencias/HU07-BUG-07-carrito-modificado.jpg)

### HU07-BUG-08 · Se muestra un error al agregar una cantidad válida aunque el producto sí queda en el carrito

**Casos y criterio.** HU07-CP-04 y HU07-CP-08, CA-03.

1. Deja una unidad de `Combination Pliers` en el carrito.
2. Abre la ficha de `Pliers`, escribe 3 y pulsa `Add to cart`.
3. Lee el aviso y abre el carrito. Verifica la fila de `Pliers` después de que cargue.

**Resultado esperado.** La aplicación confirma que agregó las tres unidades y el artículo queda en el carrito.

**Resultado obtenido.** La ficha mostró `Oeps, something went wrong.`, pero el carrito sí contenía tres unidades de `Pliers`, además de la unidad previa de `Combination Pliers`. Con sesión iniciada se reprodujo el mismo aviso al agregar dos unidades de `Combination Pliers`.

![Mensaje de error en la ficha de Pliers después de intentar agregar tres unidades](evidencias/HU07-BUG-08-aviso-al-agregar.jpg)

![Carrito con tres Pliers, un Combination Pliers y contador de cuatro unidades](evidencias/HU07-BUG-08-producto-agregado.jpg)
