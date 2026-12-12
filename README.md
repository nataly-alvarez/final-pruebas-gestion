# final-pruebas-gestion

Desarrollo de pruebas y automatización con playwright

**Parcial de QA: pruebas, casos de prueba y automatización con Playwright**

- Nombre: Sara Camila Echeverri Arrubla y Nataly Alvarez Valencia
- Facultad: Ingeniería

## Bloque 1: Teoría aplicada

### Pregunta 1: Tipos de prueba

El equipo de desarrollo cambió la forma en que la tienda calcula el total del carrito. El cambio sale a producción mañana.

El total del carrito es una **regla de negocio** que afecta dinero real: si está mal, el cliente paga de más o la tienda pierde plata. Hay que comprobar que el cálculo está bien, que los módulos que lo usan siguen recibiendo el valor correcto y que nada de lo que ya funcionaba se rompió.

| Orden | Tipo de prueba                                   | Justificación                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | **Unitarias**                                    | El cambio está en una función específica. Las unitarias detectan el error más rápido, antes de que se mezcle con otros módulos, permitiendo validar que la nueva lógica de cálculo funciona correctamente de forma aislada. Verificaríamos escenarios como descuentos, impuestos, múltiples productos, cantidades distintas y casos límite, las dejamos primeras porque son las más baratas de ejecutar y de corregir. |
| 2     | **Integración**                                  | El cálculo puede estar bien solo y aun así fallar al comunicarse con otros módulos (por ejemplo, un precio que llega como texto o sin el descuento aplicado). Aquí se detectan los fallos de comunicación entre componentes.                                                                                                                                                                                           |
| 3     | **Funcionales**                                  | Porque comprueban qué hace el sistema según el requisito. Es la validación de que el cambio cumple lo que se pidió, usando casos de prueba con datos y resultado esperado.                                                                                                                                                                                                                                             |
| 4     | **Regresión**                                    | Para asegurar que el cambio no afectó funcionalidades existentes relacionadas, como cupones de descuento, envío, proceso de pago, actualización de cantidades o cancelación de productos. Como el cálculo del total es una funcionalidad tan importante, cualquier efecto secundario podría afectar directamente las ventas.                                                                                           |
| 5     | **E2E**                                          | Porque simula al usuario de principio a fin y confirma que todo el sistema funciona integrado. Va casi al final porque es la prueba más lenta y costosa, y solo vale la pena cuando las anteriores pasaron.                                                                                                                                                                                                            |
| 6     | **Smoke** (mañana, justo después del despliegue) | Prueba rápida que confirma que el despliegue quedó estable. Si falla, se hace rollback antes de que los clientes compren con el total mal calculado.                                                                                                                                                                                                                                                                   |

### Pregunta 2: Lectura de código con fixtures

#### 1. Letras que se imprimen al ejecutar solo el test "ver catálogo"

```
C: inicio de test
E: test catálogo
D: fin de test
```

**Orden: C → E → D.**

- logger es un fixture automático, así que se prepara antes del test. Imprime C y se detiene en await use().
- Luego corre el cuerpo del test, que imprime E.
- Cuando el test termina, el fixture continúa después de use() (la parte de limpieza, como un afterEach) e imprime D.

#### 2. ¿Se imprime la letra A en el test "ver catálogo"?

No. Los fixtures de Playwright son perezosos: solo se crean si el test los pide por su nombre. El test "ver catálogo" solo pide `page`, y `logger` también pide solo `page`. Nadie pide `user`, así que ese fixture nunca se ejecuta y no se imprimen ni **A** ni **B**.

En cambio, en "iniciar sesión" sí se pide `user`, y ahí la salida sería C, A, F, B, D (o A, C, F, D, B; el orden entre los dos fixtures depende de cómo Playwright los inicialice, pero A y C siempre van antes de F, y B y D siempre después).

#### 3. Ningún test pide el fixture `logger`. ¿Se ejecuta de todas formas? ¿Por qué?

**Sí, se ejecuta en todos los tests**, porque está declarado con `{ auto: true }`. Un fixture automático no espera a que lo pidan: Playwright lo prepara en cada test que use ese `test`, aunque no aparezca en los parámetros.

Además, como es un fixture **de test** (no tiene `scope: 'worker'`), se crea y se limpia **una vez por cada prueba**: C y D se imprimen en cada test. Como `logger` depende de `page`, también obliga a abrir una página en cada test, incluso en los que no la necesitarían.

#### 4. Problema del fixture `user` con 4 workers en paralelo

**Línea responsable:**

```ts
await use({ email: "qa@tienda.com", password: "Clave123*" }); // <- PROBLEMA
```

**Problema:** todos los tests y todos los workers usan **el mismo usuario con datos fijos** (`qa@tienda.com` / `Clave123*`). Con 4 workers en paralelo, los tests corren al mismo tiempo sobre la misma cuenta:

- Si otro test le cambia la contraseña a `qa@tienda.com`, el test "iniciar sesión" intenta entrar con `Clave123*`, que ya no sirve, y falla.
- El resultado depende del orden en que corran los workers: a veces pasa y a veces falla. Es una **prueba inestable (flaky)** porque los tests **no están aislados** y comparten estado.
- El fixture dice "B: limpiando usuario", pero en realidad **no limpia nada**: no restaura la contraseña ni borra el usuario, así que el problema queda para la siguiente ejecución.
- Además, la contraseña está escrita en el código. Según lo visto en clase, las credenciales deben ir en el `.env` y no subirse al repositorio.

**Corrección propuesta:** que cada test tenga **su propio usuario**, creado en la preparación del fixture y borrado en la limpieza. Así ningún test puede afectar a otro.

```ts
import { test as base, expect } from "@playwright/test";

type Fixtures = {
  user: { email: string; password: string };
  logger: void;
};

export const test = base.extend<Fixtures>({
  user: async ({ request }, use, testInfo) => {
    // Preparación: un correo único por worker y por test
    const email = `qa+w${testInfo.workerIndex}-${Date.now()}@tienda.com`;
    const password = process.env.USER_PASSWORD!; // la clave viene del .env
    await request.post("/api/users", { data: { email, password } });
    console.log("A: creando usuario", email);

    await use({ email, password });

    // Limpieza real: se borra el usuario que creó este test
    await request.delete(`/api/users/${encodeURIComponent(email)}`);
    console.log("B: limpiando usuario", email);
  },
  logger: [
    async ({ page }, use) => {
      console.log("C: inicio de test");
      await use();
      console.log("D: fin de test");
    },
    { auto: true },
  ],
});
```

- `testInfo.workerIndex` + `Date.now()` hacen que el correo sea único, así que dos tests nunca usan la misma cuenta.
- El código después de `use()` deja el sistema como estaba.
- La contraseña sale del `.env` y no queda en el repositorio.
