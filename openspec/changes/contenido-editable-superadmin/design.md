# Design

## Context

Hoy el contenido vive en el código: JSX en `ScrollMap.tsx`, arrays en `personajes/page.tsx`,
`libros/mitologia-griega/page.tsx` y `src/lib/news-data.ts`, e imágenes en `/public`. Las páginas
son estáticas. Vercel no permite escribir en disco en producción, así que el contenido editable
debe vivir fuera del repo. Motivación y alcance: ver `proposal.md`.

Restricciones del proyecto:
- Next.js 16.2 (App Router, `proxy.ts` sustituye a `middleware`), React 19, Tailwind 3.
- El ScrollMap es la navegación principal (scroll-hijack con saltos entre puertos). No se toca su
  modelo.
- Las páginas internas `/autor`, `/libros`, `/personajes` y `/noticias` ya son server components.
- No hay proyecto de Vercel visible en la cuenta conectada: la infraestructura la crea el dueño.

## Goals / Non-Goals

**Goals:**
- Un único origen de verdad para el contenido, editable sin desplegar.
- Los mismos formularios en el modo inline y en `/admin`.
- Páginas públicas igual de rápidas que ahora (estáticas, revalidadas al guardar).
- Mismo aspecto y comportamiento tras migrar el contenido actual.

**Non-Goals:**
- Un CMS genérico o un constructor de páginas: la estructura de cada página sigue fija.
- Historial de versiones, flujo de aprobación o edición simultánea.
- Optimización de imágenes subidas más allá de `next/image`.

## Decisions

**1. Neon Postgres + Drizzle para los datos; Vercel Blob para archivos.**
Está dentro de Vercel (Marketplace), tiene plan gratuito suficiente y Drizzle da tipos y
migraciones. *Alternativas:* Supabase (un proveedor más fuera de Vercel); Git como CMS (cada
edición tarda 1-2 min en verse y necesita un token de GitHub).

**2. Dos formas de guardar: bloques y colecciones.**
Los textos fijos de cada página son `content_blocks(key, data jsonb)`; las listas que crecen
(mitologías, libros, personajes, noticias, curiosidades) son tablas. Un bloque no necesita
migración cuando se añade un campo, y las listas se ordenan y consultan bien. *Alternativa:*
todo en JSON, que complica reordenar, filtrar por publicado y garantizar slugs únicos.

**3. Un registro de campos que genera formularios y validación.**
`fields.ts` describe cada bloque y colección (tipo de campo, etiqueta, esquema zod). De ahí salen
los formularios inline, los del panel y la validación del servidor. Así añadir un campo es tocar
un sitio. *Alternativa:* formularios escritos a mano por tipo, que se desincronizan.

**4. Valores por defecto en código y mezcla al leer.**
`defaults.ts` contiene el contenido actual transcrito; `getBlock()` lo fusiona con lo guardado.
Una clave que falte nunca rompe el render y el seed reutiliza el mismo archivo.

**5. Lectura con `unstable_cache` y etiqueta única `content`; escritura con server actions.**
Las páginas siguen siendo estáticas. Cada acción termina con `updateTag("content")` y
`revalidatePath("/", "layout")`, así quien edita ve el cambio al instante (lectura de sus propias
escrituras). No se activa `cacheComponents`, que cambiaría el modelo de render de todo el sitio.

**6. Sesión propia: JWT en cookie, un único superadmin.**
`jose` firma un JWT HS256 con `AUTH_SECRET`; la cookie es httpOnly, `sameSite=lax`, segura en
producción y dura 7 días. La contraseña se guarda con bcrypt. Los intentos fallidos se registran
por IP en la base de datos (5 en 15 minutos). *Alternativa:* Auth.js, demasiado para un usuario.

**7. Defensa en profundidad.**
`proxy.ts` solo hace la redirección rápida de `/admin/*`; no es la barrera. El layout de admin y
cada server action y la ruta de subida vuelven a llamar a `requireAdmin()`.

**8. Subida directa al Blob con token de un solo uso.**
`handleUpload` de `@vercel/blob/client` genera el token tras comprobar la sesión y limitar tipo y
tamaño. El navegador sube sin pasar por la función, así que no aplican los límites de cuerpo de
las server actions (1 MB) ni de las funciones (4,5 MB). Al reemplazar o borrar, la acción borra
el archivo anterior si es una URL de Blob. Las imágenes actuales de `/public` se quedan donde
están.

**9. Texto enriquecido como HTML saneado.**
Tiptap en el editor y `sanitize-html` con lista blanca en el servidor, que es lo que se guarda.
La clase `.rich-text` reproduce los estilos actuales. *Alternativa:* Markdown, que obliga al
dueño a aprender sintaxis.

**10. Edición inline con un contexto de admin que solo carga para el superadmin.**
`AdminProvider` consulta `GET /api/admin/session` solo si existe la cookie pista `mt_admin`
(no httpOnly, sin datos sensibles). Los componentes `Editable` y `EditableCollection` son
envolturas que, sin sesión, renderizan solo a sus hijos. El editor Tiptap y los formularios se
cargan con `dynamic()` al abrir el panel, para que los visitantes no descarguen nada de esto.

**11. Convivencia con el ScrollMap: guardas, no cambios de modelo.**
`onWheel` y `onTouchMove` ignoran eventos dentro de `[data-admin-ui]` o con el panel abierto
(estado leído desde un ref del contexto, como ya se hace con `displayedIndexRef`). `onKey`
ignora además `select` y `contenteditable`. El resto de la máquina de estados no cambia.
Las secciones siguen siendo constantes (`id`, `cardSide`); solo el `label` y el contenido de las
tarjetas vienen de props.

**12. Route groups.**
Las páginas públicas pasan a `src/app/(site)/` con Header, Footer y BackToTop; `admin/` tiene su
propio layout sin cabecera pública. Las URLs no cambian. `/libros/[slug]` sustituye a
`/libros/mitologia-griega`, y el seed usa ese slug.

**Animaciones.** El panel lateral entra con una transición de desplazamiento de unos 200 ms; con
`prefers-reduced-motion` aparece sin animación. En móvil ocupa toda la pantalla y bloquea el
scroll de fondo. No se añaden animaciones al mapa.

## Risks / Trade-offs

- **[El ScrollMap captura rueda y teclado y rompe la edición]** → guardas por `data-admin-ui`,
  panel abierto y campos editables; verificación manual de los tres gestos.
- **[HTML guardado malicioso (XSS)]** → saneado en el servidor con lista blanca, URLs limitadas
  a `https:` y rutas relativas; solo el superadmin escribe.
- **[Fuerza bruta del login]** → límite por IP y mensaje genérico. IP detrás de proxy: se lee de
  `x-forwarded-for` (primer valor).
- **[Contenido inicial distinto al actual]** → el seed usa los textos transcritos y hay un punto
  de control: comparar capturas antes y después.
- **[Base de datos caída = web caída]** → las páginas son estáticas y se sirven desde caché; si
  una regeneración falla, Next conserva la versión anterior.
- **[Borrar un archivo aún usado]** → solo se borra el archivo sustituido o del elemento
  eliminado, y solo si su URL es del Blob.
- **[Dos lockfiles (npm y pnpm)]** → se usa npm como en el README; se anota que hay que eliminar
  uno.
- **[Infraestructura sin crear]** → hasta que existan `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` y
  `AUTH_SECRET`, no se puede probar contra datos reales. En local se usa una rama de Neon.

## Migration Plan

1. Crear Neon y Blob en el proyecto de Vercel y definir las variables de entorno; en local,
   `vercel env pull .env.local`.
2. `npm run db:migrate` y `npm run db:seed` (idempotente).
3. `npm run admin:create -- <email> <contraseña>`.
4. Desplegar. Comparar la home y cada página con la versión anterior.
5. **Rollback:** volver al despliegue anterior de Vercel. Los datos en Neon no se tocan y el
   código anterior no los usa.
