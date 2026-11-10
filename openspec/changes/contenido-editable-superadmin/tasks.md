# Tasks

## 1. Base de datos y dependencias

- [x] 1.1 Instalar `drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`, `@vercel/blob`, `jose`, `bcryptjs`, `zod`, `sanitize-html`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-link`, `tsx` y sus tipos con npm; verificar con `npm ls` que no hay errores.
- [x] 1.2 Crear `src/db/schema.ts` (content_blocks, mythologies, books, characters, news, curiosities, admin_users, login_attempts), `src/db/index.ts` y `drizzle.config.ts`; verificar con `npx tsc --noEmit`.
- [x] 1.3 Añadir los scripts `db:generate`, `db:migrate`, `db:seed` y `admin:create` a `package.json`, generar la migración inicial y verificar que existe en `drizzle/`.
- [x] 1.4 Añadir `*.public.blob.vercel-storage.com` a `images.remotePatterns` en `next.config.ts` y documentar las variables `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` y `AUTH_SECRET` en un `.env.example` sin valores; verificar que `.env.local` sigue ignorado por git.

## 2. Autenticación

- [x] 2.1 Implementar `src/lib/auth/session.ts` y `guard.ts` (JWT, cookies `mt_session` y `mt_admin`, `requireAdmin`, `getAdmin`); verificar con una prueba unitaria que un token manipulado o caducado se rechaza.
- [x] 2.2 Implementar las acciones `login` (con límite de 5 fallos por IP en 15 minutos y mensaje genérico) y `logout`; verificar con pruebas que el sexto intento se bloquea.
- [x] 2.3 Crear `src/proxy.ts` para `/admin/:path*` excepto `/admin/login`, y las páginas `/admin/login` y `/admin/cuenta` (cambio de contraseña); verificar que sin cookie `/admin` redirige al login.
- [x] 2.4 Crear `scripts/create-admin.ts` y verificar que crea y actualiza el superadmin ejecutándolo dos veces.

## 3. Capa de contenido

- [x] 3.1 Crear `src/lib/content/fields.ts` con el registro de bloques y colecciones y sus esquemas zod; verificar con pruebas unitarias de validación.
- [x] 3.2 Crear `defaults.ts` con todo el contenido actual transcrito (home, páginas internas, menú, footer, tema, 3 mitologías, libro, 6 personajes, 5 noticias, 20 curiosidades); verificar que los textos coinciden con los del código actual.
- [x] 3.3 Crear `queries.ts` (lecturas con `unstable_cache` y etiqueta `content`, mezcla con valores por defecto, solo elementos publicados); verificar con pruebas que un campo ausente usa el valor por defecto.
- [x] 3.4 Crear `actions.ts` (`saveBlock`, `createItem`, `updateItem`, `deleteItem`, `moveItem`) con `requireAdmin`, validación, saneado de HTML, comprobación de URLs, borrado de archivos sustituidos y revalidación; verificar con pruebas que rechazan sin sesión, limpian `script` y `javascript:` y devuelven error con slug repetido.
- [x] 3.5 Crear `scripts/seed.ts` idempotente y la ruta `src/app/api/admin/upload/route.ts` (sesión, tipos y tamaños permitidos); verificar que ejecutar el seed dos veces no duplica datos y que una subida sin sesión falla.

## 4. Web pública desde la base de datos

- [x] 4.1 Reorganizar en route groups: mover las páginas públicas a `src/app/(site)/` con su layout (Header, Footer, BackToTop leyendo `site.header`, `site.footer` y `site.theme`) y dejar html, body, fuentes, ThemeProvider y Analytics en el layout raíz; verificar con `npm run build` que las rutas no cambian.
- [x] 4.2 Convertir la home en server component que lee los bloques `home.*`, y pasar el contenido a `Hero` y `ScrollMap`; verificar que la home se renderiza con el contenido sembrado.
- [x] 4.3 Cambiar `ScrollMap.tsx` para que las tarjetas, los nombres de los puertos y las imágenes del tema reciban props, eliminar las constantes de datos y corregir el enlace de descarga; verificar a mano que los saltos con rueda, gesto táctil y flechas, el fade-out → viaje → fade-in, el cierre de la tarjeta y los botones anterior y siguiente se comportan igual que antes.
- [x] 4.4 Migrar `/autor`, `/libros`, `/libros/[slug]` (con `generateStaticParams`), `/personajes`, `/noticias` y `/noticias/[slug]` a la base de datos con `RichText`, `ChapterDownloadButton` por props y sin `news-data.ts`; verificar que `/libros/mitologia-griega` y las 5 noticias existen y que una noticia sin publicar da 404.
- [x] 4.5 Añadir los estilos `.rich-text` a `globals.css`; **punto de control:** comparar capturas de la home y de cada página interna con `main` y confirmar que no hay diferencias visuales.

## 5. Formularios y panel /admin

- [x] 5.1 Crear `src/components/admin/` con `ContentForm` y los campos (texto, textarea, texto enriquecido con Tiptap, imagen con subida y vista previa, PDF, select, etiquetas, booleano, fecha, lista); verificar con pruebas de componente que generan los campos del registro y muestran errores de validación.
- [x] 5.2 Crear `CollectionManager` (listar, crear, editar, borrar con confirmación, subir y bajar) y avisos de resultado; verificar el CRUD completo de una colección.
- [x] 5.3 Crear el panel `/admin` (inicio, bloques, colecciones, cuenta) con `robots: noindex`; verificar que cada tipo de contenido se puede gestionar y que las páginas llevan noindex.

## 6. Modo edición inline

- [x] 6.1 Crear `AdminProvider`, `AdminBar`, `Editable`, `EditableCollection` y `EditDrawer` (pantalla completa en móvil, sin animación con `prefers-reduced-motion`, confirmación al cerrar con cambios), cargando el editor con `dynamic()`; verificar que un visitante sin sesión no hace la consulta de sesión ni descarga código del editor.
- [x] 6.2 Aplicar `Editable` y `EditableCollection` al Hero, las 6 tarjetas, los puertos y el tema, Header, Footer y las páginas internas; verificar que cada bloque se edita y el cambio se ve sin redespliegue.
- [x] 6.3 Añadir al ScrollMap las guardas de rueda, táctil y teclado para `[data-admin-ui]`, panel abierto, `select` y `contenteditable`; verificar que la rueda y las flechas dentro del panel no cambian de puerto y que con el panel cerrado la navegación sigue igual.

## 7. Limpieza y documentación

- [x] 7.1 Eliminar `Biography`, `Books`, `Characters`, `Events`, `News` y `MapPin` y los hooks sin uso; verificar con `npm run build` que no queda ninguna referencia rota.
- [x] 7.2 Actualizar el README (variables de entorno, migrar, sembrar, crear el admin, cómo editar) y apuntar que hay que eliminar uno de los dos lockfiles; verificar siguiendo el README desde cero en una rama de base de datos.

## 8. Verificación final

- [x] 8.1 Ejecutar `npm run lint` y `npm run build` y corregir todos los errores antes de dar el cambio por terminado.
- [ ] 8.2 Recorrer el CRUD de extremo a extremo con el servidor local: editar el Hero inline, crear una noticia con imagen, cambiar el PDF de un libro y descargarlo, reordenar personajes, borrar una curiosidad y cambiar el mapa nórdico; verificar que cada cambio se ve sin redespliegue.
- [x] 8.3 Comprobar la seguridad: `/admin/*`, una acción de guardado y la subida sin sesión fallan, y el sexto login fallido se bloquea; comprobar en móvil (390 px) y con `prefers-reduced-motion`.

## Workflow follow-up

- Archivar el cambio cuando esté desplegado y verificado.
