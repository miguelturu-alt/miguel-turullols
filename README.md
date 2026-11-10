# mythbook-author

Web de un autor de libros de mitología para niños. Next.js 16 (App Router), React 19, Tailwind 3.

Todo el contenido (textos e imágenes) se edita desde la propia web, con un único usuario
**superadmin**. El contenido vive en una base de datos Neon (Postgres) y los archivos subidos
(imágenes y PDF) en Vercel Blob.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copia `.env.example` y rellena los valores en `.env.local` o `.env.development.local` (ninguno de
los dos se sube a git).

| Variable | Para qué | De dónde sale |
|---|---|---|
| `DATABASE_URL` | Base de datos | Neon, al conectarlo al proyecto de Vercel |
| `BLOB_STORE_ID` (y `VERCEL_OIDC_TOKEN`) o `BLOB_READ_WRITE_TOKEN` | Subida de archivos | Vercel Blob, al conectarlo al proyecto |
| `AUTH_SECRET` | Firma de la sesión del superadmin | Tú: `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"` |
| `CONTACT_EMAIL`, `RESEND_API_KEY`, `NEXT_PUBLIC_HCAPTCHA_SITE_KEY`, `HCAPTCHA_SECRET_KEY` | Formularios de contacto | Pendientes del dominio propio |

Con `vercel link` y `vercel env pull .env.development.local` se descargan las variables de Vercel.
Ten en cuenta:

- Vercel **no exporta** las variables marcadas como secretas (las de Neon lo son): `DATABASE_URL`
  llegará vacía o como marcador. Copia la cadena de conexión desde la consola de Neon.
- Repetir `vercel env pull` **sobrescribe el archivo**. Para renovar solo el token de Blob, descarga
  a otro archivo y copia únicamente la línea `VERCEL_OIDC_TOKEN`.
- El token de Blob (`VERCEL_OIDC_TOKEN`) caduca a las pocas horas. Para subir archivos en local, el
  almacén Blob debe estar conectado también al entorno **Development** del proyecto.
- `next build` no lee `.env.development.local`. Para compilar en local con esas variables:
  `set -a && source .env.development.local && set +a && npx next build`.

## Base de datos

```bash
npm run db:migrate                                       # crea las tablas
npm run db:seed                                          # carga el contenido inicial (repetible)
npm run admin:create -- tu@email.com una-contraseña-larga # crea o actualiza el superadmin
```

- `db:seed` es repetible: los bloques solo se crean si faltan y cada colección solo se rellena si
  está vacía, así que nunca pisa lo ya editado. Con `-- --force` se restauran los bloques a sus
  valores iniciales.
- La contraseña debe tener al menos 10 caracteres. También se cambia desde `/admin/cuenta`.
- Tras cambiar `src/db/schema.ts`: `npm run db:generate` y después `npm run db:migrate`.

## Cómo se edita el contenido

1. Entra en `/admin/login` con el superadmin.
2. **Sobre la web real:** aparece una barra abajo a la izquierda. Activa «Modo edición» y pulsa el
   lápiz junto a cada bloque. Se abre un panel lateral con el formulario; al guardar, el cambio se
   ve en el momento, sin volver a desplegar.
3. **Panel `/admin`:** textos e imágenes por bloque, y listas de noticias, libros, mitologías,
   personajes y curiosidades (crear, editar, borrar, reordenar).

Las 6 secciones del mapa de la home y su orden son fijos; se edita su contenido, no su estructura.

## Estructura

```
src/
├── app/
│   ├── (site)/        → web pública (home, /autor, /libros, /personajes, /noticias)
│   ├── admin/         → login y panel de administración
│   └── api/admin/     → subida de archivos y comprobación de sesión
├── components/
│   ├── ScrollMap.tsx  → mapa interactivo (navegación principal)
│   ├── admin/         → formularios, panel lateral, barra y lápices de edición
│   └── ui/            → botones, modales, tarjetas de libros
├── db/                → esquema de la base de datos (Drizzle)
├── lib/
│   ├── auth/          → sesión, login y límite de intentos
│   └── content/       → campos editables, valores iniciales, lecturas y escrituras
└── proxy.ts           → redirige /admin/* al login si no hay sesión
drizzle/               → migraciones
scripts/               → seed y creación del superadmin
```

Para añadir un campo editable, descríbelo en `src/lib/content/fields.ts`: de ahí salen el
formulario y la validación. Los valores iniciales están en `src/lib/content/defaults.ts`.

## Tests

```bash
npm test
```

## Cambio de tema

El cambio claro ↔ oscuro usa la View Transitions API con un clip-path reveal:
- Oscuro se revela **hacia abajo** (inset desde arriba)
- Claro se revela **hacia arriba** (inset desde abajo)

## Accesibilidad

- Cumple WCAG 2.1 AA
- Skip link
- Roles ARIA y aria-labels
- Focus visible ring
- Contraste adecuado en ambos temas
- Navegación por teclado
- El panel de edición respeta `prefers-reduced-motion`

## Notas del repositorio

- Hay dos lockfiles (`package-lock.json` y `pnpm-lock.yaml`). Se usa npm; conviene eliminar el que
  no se use.
- La descarga del capítulo de prueba usa el flag `REQUIRE_FORM` de
  `src/components/ChapterDownloadButton.tsx`; el backend de correo (Resend + hCaptcha) sigue
  pendiente del dominio propio.
