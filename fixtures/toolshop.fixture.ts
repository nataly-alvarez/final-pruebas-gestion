import { test as base } from '@playwright/test';
import { CarritoPage } from '../pages/CarritoPage';
import { CatalogoPage } from '../pages/CatalogoPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductoPage } from '../pages/ProductoPage';

type Usuario = {
  correo: string;
  contrasena: string;
};

type Fixtures = {
  usuario: Usuario;
  sesionIniciada: void;
  catalogo: CatalogoPage;
  producto: ProductoPage;
  carrito: CarritoPage;
};

export const test = base.extend<Fixtures>({
  usuario: async ({}, use) => {
    const correo = process.env.TOOLSHOP_EMAIL?.trim();
    const contrasena = process.env.TOOLSHOP_PASSWORD;

    if (!correo || !contrasena) {
      throw new Error(
        'Configura TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD con tu cuenta de prueba de Toolshop.',
      );
    }

    await use({ correo, contrasena });
  },

  sesionIniciada: [async ({ page, usuario }, use, testInfo) => {
    await new LoginPage(page).iniciarSesion(usuario.correo, usuario.contrasena);

    // Graba el flujo del carrito después del formulario de acceso.
    const traza = page.context().tracing;
    const ruta = testInfo.outputPath('trace.zip');
    await traza.start({ screenshots: true, snapshots: true, sources: false });

    try {
      await use();
    } finally {
      await traza.stop({ path: ruta });
      await testInfo.attach('trace', { path: ruta, contentType: 'application/zip' });
    }
  }, { auto: true }],

  catalogo: async ({ page }, use) => {
    await use(new CatalogoPage(page));
  },

  producto: async ({ page }, use) => {
    await use(new ProductoPage(page));
  },

  carrito: async ({ page }, use) => {
    await use(new CarritoPage(page));
  },
});
