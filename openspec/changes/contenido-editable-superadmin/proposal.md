# Proposal

## Why

Todo el contenido de la web (textos, noticias, personajes, libros, curiosidades, imágenes del mapa)
está escrito a mano en el código. Cualquier cambio, por pequeño que sea, exige tocar código y
volver a desplegar. El dueño del sitio necesita poder mantener su propio contenido sin depender
de un desarrollador.

## What Changes

- Un único usuario **superadmin** inicia sesión desde la propia web (`/admin/login`) y puede
  crear, leer, editar y borrar todo el contenido.
- El contenido pasa del código a una base de datos (Neon Postgres + Drizzle). Las imágenes y los
  PDFs subidos se guardan en Vercel Blob.
- Dos formas de editar, con los mismos formularios:
  - **Modo edición inline** sobre la web real: lápiz en cada bloque que abre un panel lateral.
  - **Panel `/admin`** con listados para noticias, libros, mitologías, personajes y curiosidades.
- Editable: textos de la home (Hero y las 6 tarjetas del mapa) y de las páginas internas
  (`/autor`, `/libros`, `/libros/[slug]`, `/personajes`, `/noticias`, `/noticias/[slug]`),
  imágenes del mapa y del tema (mapas, barcos, marcadores, insignias), PDF del capítulo de cada
  libro, y textos del menú y del footer.
- Las páginas públicas siguen siendo estáticas y se revalidan al guardar.
- Las URLs actuales no cambian. `/libros/mitologia-griega` pasa a ser `/libros/[slug]`.
- Se elimina `src/lib/news-data.ts` y los componentes sin uso (`Biography`, `Books`,
  `Characters`, `Events`, `News`, `MapPin`).
- Se corrige la caja de descarga del ContactCard, que hoy apunta a un PDF que no existe.

**Se conserva del ScrollMap:** las 6 secciones (ids, orden y lado de la tarjeta), el scroll-hijack
con prioridad al scroll interno de la tarjeta, la secuencia fade-out → el barco viaja → fade-in,
los puertos clicables, los botones anterior/siguiente, las flechas de teclado y los puntos de
progreso. Solo cambia de dónde sale el contenido que va dentro. El scroll-hijack se desactiva
mientras se usa el panel de edición.

**Fuera de alcance:**
- SEO y metadatos (siguen en el código, salvo los que ya salen del contenido).
- Añadir, quitar o reordenar las secciones de la home.
- Varios usuarios o roles.
- Conectar el formulario del ContactCard a `/api/contact`.
- Activar `REQUIRE_FORM` o el backend de Resend/hCaptcha (pendiente del dominio propio).
- Activar `cacheComponents`.

## Capabilities

### New Capabilities
- `admin-auth`: login del superadmin, sesión por cookie firmada, protección de `/admin` y de todas
  las escrituras, límite de intentos y cambio de contraseña.
- `content-management`: almacenamiento y CRUD del contenido (bloques y colecciones), validación,
  saneado del HTML, subida de imágenes y PDFs, y revalidación de las páginas públicas.
- `inline-editing`: modo edición sobre la web real y panel `/admin`, con formularios compartidos y
  compatibilidad con el ScrollMap.

### Modified Capabilities

## Impact

- **Código:** `src/app` (route groups `(site)` y `admin`, nuevas rutas y API), `src/components`
  (`ScrollMap`, `Hero`, `Header`, `Footer`, `ThemeToggle`, `ChapterDownloadButton`, nueva carpeta
  `admin/`), `src/lib/content`, `src/lib/auth`, `src/db`, `src/proxy.ts`, `next.config.ts`,
  `globals.css`, `scripts/`.
- **Dependencias nuevas:** `drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`,
  `@vercel/blob`, `jose`, `bcryptjs`, `zod`, `@tiptap/*`, `sanitize-html`, `tsx`.
- **Variables de entorno nuevas:** `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `AUTH_SECRET`
  (nunca en el código).
- **Infraestructura:** base de datos Neon y almacén Blob en el proyecto de Vercel, que hoy no
  aparece en la cuenta conectada; lo debe crear el dueño del proyecto.
