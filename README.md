# mythbook-author

Aplicación web para un autor de libros de mitología para niños.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
├── app/              → App Router (layout, page, globals.css)
├── components/       → Componentes React
│   ├── Header.tsx    → Navegación + tema
│   ├── Hero.tsx      → Sección de bienvenida con parallax
│   ├── ScrollMap.tsx → Mapa interactivo con camino animado
│   ├── MapPin.tsx    → Chinchetas del mapa
│   ├── Biography.tsx → Biografía del autor
│   ├── Books.tsx     → Listado de libros
│   ├── Events.tsx    → Timeline de eventos
│   └── Footer.tsx    → Pie de página
├── context/          → ThemeContext (claro/oscuro con View Transitions)
├── hooks/            → Custom hooks (scroll progress, intersection)
└── types/            → Declaraciones de tipos adicionales
public/
├── images/           → Fotos (author.webp, portadas de libros)
└── maps/             → Assets del mapa (fondo claro/oscuro, chinchetas)
```

## Assets pendientes

- `/public/images/author.webp` → Foto del autor
- `/public/maps/map-light.webp` → Fondo del mapa (modo claro)
- `/public/maps/map-dark.webp` → Fondo del mapa (modo oscuro)
- Chinchetas personalizadas por tema
- Imagen del cielo personalizada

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
