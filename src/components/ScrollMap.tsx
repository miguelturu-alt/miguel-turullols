"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { SectionContent, type MapContent } from "@/components/ScrollMapCards";
import { useAdmin } from "@/components/admin/AdminContext";
import { EditButton } from "@/components/admin/EditButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOBILE_MAX_W, buildRoute, clampLabelX, getWaypoints, pointAt } from "@/components/scrollMapRoute";

/* ═══════════════════════════════════════════════════════════════════════════════
   CONFIGURACIÓN
   ═══════════════════════════════════════════════════════════════════════════════ */

type EditSection = React.ComponentProps<typeof EditButton>["sections"];

// Qué se edita desde el lápiz de cada tarjeta del mapa (en el mismo orden que SECTIONS).
const CARD_EDIT: EditSection[] = [
  [{ label: "Texto", kind: "block", key: "home.author" }],
  [{ label: "Texto", kind: "block", key: "home.books" }, { label: "Libros", kind: "collection", name: "books" }],
  [{ label: "Texto", kind: "block", key: "home.characters" }, { label: "Personajes", kind: "collection", name: "characters" }],
  [{ label: "Texto", kind: "block", key: "home.news" }, { label: "Noticias", kind: "collection", name: "news" }],
  [{ label: "Texto", kind: "block", key: "home.curiosities" }, { label: "Curiosidades", kind: "collection", name: "curiosities" }],
  [{ label: "Texto", kind: "block", key: "home.contact" }],
];

const HEADER_H = 64; // h-16 (4rem) en Header.tsx

// Anclas de cada puerto: también son el destino de los enlaces del menú (#libros, etc.).
const SECTIONS = [
  { id: "sobre-el-autor" },
  { id: "libros" },
  { id: "personajes" },
  { id: "noticias" },
  { id: "curiosidades" },
  { id: "contacto" },
];

const SECTION_VH = 100; // recorrido de scroll por puerto
const INTRO_VH   = 30;  // entrada antes del primer puerto
const OUTRO_VH   = 60;  // cola tras el último puerto (hasta el pie)

// Navegación: con una tarjeta abierta, cada gesto se convierte en un salto de puerto a puerto.
const FADE_OUT_MS     = 300; // la tarjeta se desvanece y el mapa se enfoca antes de que zarpe el barco
const REVEAL_MS       = 520; // el velo desenfoca el mapa al atracar
const REVEAL_DELAY_MS = 90;  // breve pausa tras atracar, antes de empezar a abrir la tarjeta
const CONTENT_LAG_MS  = 140; // el texto entra un poco después del velo
// Velo sobre el mapa: lo bastante ligero para que se vea el mapa, desenfocado, detrás del texto.
const VEIL_BLUR_PX    = 10;
const VEIL_LIGHT      = "255, 253, 247"; // parchment-cream
const VEIL_DARK       = "20, 13, 46";    // night-deep
const VEIL_ALPHA_LIGHT = 0.5;
const VEIL_ALPHA_DARK  = 0.55;
const WHEEL_THRESHOLD = 40;  // delta de rueda acumulado para saltar
const TOUCH_THRESHOLD = 45;  // px de deslizamiento para saltar
const GESTURE_GAP_MS  = 220; // pausa que separa un gesto de rueda del siguiente (corta la inercia)
const REVEAL_EASE     = "cubic-bezier(0.16, 1, 0.3, 1)";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic   = (t: number) => 1 - Math.pow(1 - t, 3);
/** Duración del viaje según la distancia (fracción de la ruta): ~1,1 s entre puertos vecinos. */
const sailDuration = (dist: number) => Math.min(2000, Math.max(750, 650 + dist * 2600));

/* ═══════════════════════════════════════════════════════════════════════════════
   MARCADOR DE PUERTO
   ═══════════════════════════════════════════════════════════════════════════════ */

function PortMarker({ src, x, y, size, glow, glowColor }: {
  src: string; x: number; y: number; size: number; glow: boolean; glowColor: string;
}) {
  return (
    <image
      href={src}
      x={x - size / 2}
      y={y - size * 0.9}
      width={size}
      height={size}
      style={{
        transformBox: "fill-box",
        transformOrigin: "50% 90%",
        transform: glow ? "scale(1.2)" : "scale(1)",
        filter: glow ? `drop-shadow(0 0 10px ${glowColor})` : "none",
        transition: `transform 0.5s ${REVEAL_EASE}, filter 0.5s ease`,
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   TARJETA DE PUERTO (memorizada: en cada salto solo se repintan la que se va y la que llega)
   ═══════════════════════════════════════════════════════════════════════════════ */

const MapCard = memo(function MapCard({ index, label, show, isDark, content, scrollRef, onClose }: {
  index: number;
  label: string;
  show: boolean;
  isDark: boolean;
  content: MapContent;
  scrollRef: (el: HTMLDivElement | null) => void;
  onClose: () => void;
}) {
  // Abrir: el velo desenfoca y tiñe el mapa, y el texto entra justo después.
  // Cerrar: el texto se va primero y el mapa vuelve a enfocarse antes de que zarpe el barco.
  // El velo no tiene ningún antecesor con opacidad < 1: si lo tuviera, el navegador no
  // aplicaría el desenfoque durante la transición y aparecería de golpe al final.
  const veilColor = isDark ? VEIL_DARK : VEIL_LIGHT;
  const veilAlpha = isDark ? VEIL_ALPHA_DARK : VEIL_ALPHA_LIGHT;
  const veilFilter = show ? `blur(${VEIL_BLUR_PX}px) saturate(1.15)` : "blur(0px) saturate(1)";
  const veilTransition = (["backdrop-filter", "-webkit-backdrop-filter", "background-color"] as const)
    .map((prop) => show
      ? `${prop} ${REVEAL_MS}ms ${REVEAL_EASE} ${REVEAL_DELAY_MS}ms`
      : `${prop} ${FADE_OUT_MS}ms ease-in-out`)
    .join(", ");
  const contentDelay = REVEAL_DELAY_MS + CONTENT_LAG_MS;
  const fade = show
    ? `opacity ${REVEAL_MS - 80}ms ${REVEAL_EASE} ${contentDelay}ms`
    : `opacity ${Math.round(FADE_OUT_MS * 0.6)}ms ease-out`;
  return (
    <div
      role="region"
      aria-label={label}
      aria-hidden={!show}
      inert={!show}
      className="absolute inset-0"
      style={{
        visibility: show ? "visible" : "hidden",
        transition: show ? "visibility 0s" : `visibility 0s linear ${FADE_OUT_MS}ms`,
      }}
    >
      {/* Velo: desenfoca y tiñe el mapa; forma parte de la transición de abrir y cerrar */}
      <div
        aria-hidden="true"
        className="absolute inset-0 will-change-[backdrop-filter]"
        style={{
          backdropFilter: veilFilter,
          WebkitBackdropFilter: veilFilter,
          backgroundColor: `rgba(${veilColor}, ${show ? veilAlpha : 0})`,
          transition: veilTransition,
        }}
      />

      <div
        ref={show ? scrollRef : undefined}
        className={`map-card absolute inset-0 overflow-y-auto ${isDark ? "text-night-100" : "text-parchment-900"}`}
        style={{ opacity: show ? 1 : 0, transition: fade }}
      >
        <div
          className="max-w-xl xl:max-w-2xl mx-auto min-h-full flex flex-col justify-center py-14"
          style={{
            transform: show ? "translateY(0)" : "translateY(10px)",
            transition: show
              ? `transform ${REVEAL_MS + 120}ms ${REVEAL_EASE} ${contentDelay}ms`
              : `transform ${Math.round(FADE_OUT_MS * 0.6)}ms ease-in`,
          }}
        >
          <SectionContent index={index} isDark={isDark} content={content} />
        </div>
      </div>

      <div style={{ opacity: show ? 1 : 0, transition: fade }}>
        <EditButton title={label} sections={CARD_EDIT[index]} className="absolute top-4 right-16" />

        {/* Cerrar: libera el mapa y la página que hay debajo */}
        <button
          type="button"
          aria-label="Cerrar detalle"
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 grid place-items-center
            w-11 h-11 rounded-full shadow-md transition-colors
            ${isDark
              ? "bg-night-800/90 text-night-200 hover:bg-night-700 ring-1 ring-night-600/60"
              : "bg-white/90 text-parchment-700 hover:bg-white ring-1 ring-parchment-300"}`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
});

/* ═══════════════════════════════════════════════════════════════════════════════
   VIAJE POR EL MAPA
   ═══════════════════════════════════════════════════════════════════════════════ */

function ScrollMapJourney({ content, onShowList }: { content: MapContent; onShowList: () => void }) {
  const { theme } = useTheme();
  const reduced = useReducedMotion();

  const containerRef = useRef<HTMLElement>(null);
  const viewportRef  = useRef<HTMLDivElement>(null);
  const pathRef      = useRef<SVGPathElement>(null);
  const boatRef      = useRef<SVGGElement>(null);
  const boatFlipRef  = useRef<SVGGElement>(null);
  const imgLightRef  = useRef<HTMLImageElement>(null);
  const imgDarkRef   = useRef<HTMLImageElement>(null);
  const anchorRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const cardScrollRef = useRef<HTMLDivElement | null>(null);

  const [dims, setDims] = useState({ w: 1440, h: 836 });
  const [markerFracs, setMarkerFracs] = useState<number[]>([]);
  // Puerto al que corresponde la posición actual (-1 = antes del primero).
  const [activeIndex, setActiveIndex] = useState(-1);
  // Puerto en el que el barco está atracado (-1 = navegando). Solo entonces se ve su tarjeta.
  const [dockedIndex, setDockedIndex] = useState(-1);
  // El visitante cerró la tarjeta del puerto actual (deja ver el mapa y libera la página).
  const [cardClosed, setCardClosed] = useState(false);

  const isDark = theme === "dark";
  const N = SECTIONS.length;
  const labels = [
    content.map.author, content.map.books, content.map.characters,
    content.map.news, content.map.curiosities, content.map.contact,
  ];
  const totalVh = INTRO_VH + N * SECTION_VH + OUTRO_VH;

  /* ── Estado espejo para los listeners, que se registran una sola vez ── */
  const activeIndexRef = useRef(activeIndex);
  const dockedIndexRef = useRef(dockedIndex);
  const cardClosedRef  = useRef(cardClosed);
  const reducedRef     = useRef(reduced);
  activeIndexRef.current = activeIndex;
  dockedIndexRef.current = dockedIndex;
  cardClosedRef.current  = cardClosed;
  reducedRef.current     = reduced;

  /* ── Estado de la animación del barco (fuera de React: no provoca renders) ── */
  const markerFracsRef = useRef<number[]>([]);
  const lutRef         = useRef<ReturnType<typeof buildRoute>["lut"] | null>(null);
  const fracRef        = useRef(0);
  const rafRef         = useRef<number | null>(null);
  const departRef      = useRef<number | null>(null);
  const lastXRef       = useRef<number | null>(null);
  const facingRef      = useRef(1);
  const hasSailedRef   = useRef(false);
  const navLockRef     = useRef(false); // salto pedido por el visitante en curso
  const lockTimerRef   = useRef<number | null>(null);
  const navigateToRef  = useRef<(i: number) => void>(() => {});

  // Mientras el panel de edición está abierto, el mapa no interpreta rueda, gestos ni teclas.
  const { drawerOpen: adminDrawerOpen } = useAdmin();
  const adminDrawerOpenRef = useRef(adminDrawerOpen);
  adminDrawerOpenRef.current = adminDrawerOpen;
  const fromAdminUi = useCallback(
    (e: Event) => adminDrawerOpenRef.current || Boolean((e.target as Element | null)?.closest?.("[data-admin-ui]")),
    [],
  );

  const route     = useMemo(() => buildRoute(dims.w, dims.h), [dims]);
  const waypoints = useMemo(() => getWaypoints(dims.w, dims.h), [dims]);

  /* ── Pinta barco, estela y parallax en una fracción de la ruta, directamente en el DOM ── */
  const applyFrac = useCallback((frac: number) => {
    fracRef.current = frac;
    const lut = lutRef.current;
    if (!lut) return;
    const pt = pointAt(lut, frac);
    boatRef.current?.setAttribute("transform", `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`);
    if (lastXRef.current !== null) {
      const dx = pt.x - lastXRef.current;
      const facing = dx > 0.4 ? 1 : dx < -0.4 ? -1 : facingRef.current;
      if (facing !== facingRef.current && boatFlipRef.current) {
        facingRef.current = facing;
        boatFlipRef.current.style.transform = `scaleX(${facing})`;
      }
    }
    lastXRef.current = pt.x;
    // La estela usa pathLength=1: el desfase es directamente la parte que falta por recorrer.
    pathRef.current?.style.setProperty("stroke-dashoffset", String(Math.max(0, 1 - frac)));
    // La imagen mide un 120 % del visor: ±6 % de su altura la mantiene siempre cubriéndolo.
    const shift = `translateY(${((0.5 - frac) * 12).toFixed(2)}%)`;
    if (imgLightRef.current) imgLightRef.current.style.transform = shift;
    if (imgDarkRef.current) imgDarkRef.current.style.transform = shift;
  }, []);

  /* ── Tamaño del lienzo: sigue al visor (también cuando cambia la barra del navegador móvil) ── */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const w = Math.round(r.width);
      const h = Math.round(r.height);
      if (w > 0 && h > 0) setDims((d) => (d.w === w && Math.abs(d.h - h) < 2 ? d : { w, h }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ── Nueva geometría: tabla de puntos y fracción de cada puerto (ya calculadas en JS) ── */
  useLayoutEffect(() => {
    lutRef.current = route.lut;
    const fracs = route.portFracs;
    markerFracsRef.current = fracs;
    setMarkerFracs(fracs);
    // Con la nueva geometría, el barco atracado se recoloca en su puerto.
    const docked = dockedIndexRef.current;
    lastXRef.current = null;
    applyFrac(docked >= 0 && rafRef.current == null ? fracs[docked] : fracRef.current);
  }, [route, applyFrac]);

  /* ── Scroll-snap en <html> solo mientras el mapa está montado ── */
  useEffect(() => {
    document.documentElement.classList.add("snap-y");
    return () => document.documentElement.classList.remove("snap-y");
  }, []);

  /* ── Puerto activo según el scroll (cuando es el visitante quien desplaza la página) ── */
  const computeActiveRef = useRef<() => void>(() => {});
  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      if (navLockRef.current) return; // durante un salto manda el salto, no el scroll
      const anchors = anchorRefs.current;
      const firstTop = anchors[0]?.getBoundingClientRect().top;
      if (firstTop == null) return;
      const sectionPx = (window.innerHeight * SECTION_VH) / 100;
      if (firstTop - HEADER_H > sectionPx * 0.5) { setActiveIndex(-1); return; }
      let best = 0, bestD = Infinity;
      anchors.forEach((a, i) => {
        if (!a) return;
        const d = Math.abs(a.getBoundingClientRect().top - HEADER_H);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActiveIndex(best);
    };
    computeActiveRef.current = compute;
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(compute); };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* ── Viaje del barco ── */
  const arrive = useCallback((i: number) => {
    rafRef.current = null;
    if (i !== activeIndexRef.current) return; // el destino cambió por el camino: otro viaje lo gestiona
    if (lockTimerRef.current) { clearTimeout(lockTimerRef.current); lockTimerRef.current = null; }
    navLockRef.current = false;
    dockedIndexRef.current = i;
    setDockedIndex(i);
    // Por si la página se movió mientras el barco navegaba (p. ej. un enlace del menú).
    computeActiveRef.current();
  }, []);

  const sail = useCallback((i: number, delay: number) => {
    const fracs = markerFracsRef.current;
    if (!fracs.length) return;
    if (departRef.current) { clearTimeout(departRef.current); departRef.current = null; }
    const to = i < 0 ? 0 : fracs[i];

    const go = () => {
      departRef.current = null;
      const wasMoving = rafRef.current != null;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      const from = fracRef.current;
      const dist = Math.abs(to - from);
      // Al cargar directamente en un puerto (p. ej. /#libros) el barco aparece ya atracado.
      const instant = reducedRef.current || (!hasSailedRef.current && i > 0);
      hasSailedRef.current = true;
      if (dist < 0.0005 || instant) { applyFrac(to); arrive(i); return; }

      const dur = sailDuration(dist);
      const ease = wasMoving ? easeOutCubic : easeInOutCubic; // si ya navegaba, sigue sin frenar
      let start = -1;
      const step = (now: number) => {
        if (start < 0) start = now;
        const p = Math.min(1, (now - start) / dur);
        applyFrac(from + (to - from) * ease(p));
        if (p < 1) rafRef.current = requestAnimationFrame(step);
        else arrive(i);
      };
      rafRef.current = requestAnimationFrame(step);
    };

    if (delay > 0) departRef.current = window.setTimeout(go, delay);
    else go();
  }, [applyFrac, arrive]);

  /* ── Cada cambio de puerto: la tarjeta se desvanece, el barco zarpa y atraca ── */
  useEffect(() => {
    if (!markerFracs.length) return;
    if (activeIndex === dockedIndexRef.current && rafRef.current == null && departRef.current == null) return;
    const hadCard = dockedIndexRef.current >= 0 && !cardClosedRef.current;
    dockedIndexRef.current = -1;
    setDockedIndex(-1);
    sail(activeIndex, hadCard ? FADE_OUT_MS : 0);
  }, [activeIndex, markerFracs, sail]);

  /* ── Al cambiar de puerto, su tarjeta vuelve a abrirse ── */
  useEffect(() => { setCardClosed(false); }, [activeIndex]);

  useEffect(() => () => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    if (departRef.current) clearTimeout(departRef.current);
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
  }, []);

  /* ── Saltar a un puerto (flechas, puntos, puertos, rueda y gestos) ── */
  const navigateTo = useCallback((i: number) => {
    if (i < 0 || i >= N || navLockRef.current) return;
    if (i === activeIndexRef.current && dockedIndexRef.current === i) { setCardClosed(false); return; }
    navLockRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => { navLockRef.current = false; lockTimerRef.current = null; }, 4000);
    // La página salta al ancla al instante: el visor del mapa es sticky, así que el salto no se ve
    // y el único movimiento visible es el del barco.
    const el = anchorRefs.current[i];
    if (el) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - HEADER_H, behavior: "instant" });
    }
    setCardClosed(false);
    setActiveIndex(i);
  }, [N]);
  navigateToRef.current = navigateTo;

  /* ── Teclado: las flechas recorren los puertos mientras el mapa está en pantalla ── */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if ((document.activeElement as HTMLElement | null)?.isContentEditable) return;
      if (fromAdminUi(e)) return;
      const idx = activeIndexRef.current;
      if (idx < 0) return;
      const r = containerRef.current?.getBoundingClientRect();
      if (!r || r.bottom < window.innerHeight * 0.6) return; // ya se está leyendo el pie
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (idx < N - 1) { e.preventDefault(); navigateToRef.current(idx + 1); }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (idx > 0) { e.preventDefault(); navigateToRef.current(idx - 1); }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [N, fromAdminUi]);

  /* ── Rueda y gestos: con una tarjeta abierta, un gesto = un salto. El scroll interno de la
     tarjeta tiene prioridad; la inercia del trackpad nunca encadena un segundo salto. ── */
  useEffect(() => {
    const innerScrollWins = (dir: number): boolean => {
      const card = cardScrollRef.current;
      if (!card) return false;
      const atTop    = card.scrollTop <= 0;
      const atBottom = Math.ceil(card.scrollTop + card.clientHeight) >= card.scrollHeight - 1;
      return dir > 0 ? !atBottom : !atTop;
    };
    const cardVisible = () => dockedIndexRef.current >= 0 && !cardClosedRef.current;
    // Navegando hacia un puerto (no de vuelta a la portada): la página no debe seguir moviéndose.
    const sailingToPort = () =>
      activeIndexRef.current >= 0 && (rafRef.current != null || departRef.current != null);

    let lastWheel = 0;
    let gestureUsed = false;
    let accum = 0;
    const onWheel = (e: WheelEvent) => {
      if (fromAdminUi(e) || e.ctrlKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return; // scroll horizontal: no es navegación
      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP_MS) { gestureUsed = false; accum = 0; }
      lastWheel = now;
      if (navLockRef.current || sailingToPort()) { e.preventDefault(); gestureUsed = true; return; }
      if (!cardVisible()) return;                       // sin tarjeta: scroll libre
      if (gestureUsed) { e.preventDefault(); return; }  // cola de inercia del gesto que ya saltó
      const dir = e.deltaY > 0 ? 1 : -1;
      if (innerScrollWins(dir)) return;
      const dest = activeIndexRef.current + dir;
      if (dest < 0 || dest >= N) return;                // en un extremo: la página puede salir
      e.preventDefault();
      accum += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
      if (accum >= WHEEL_THRESHOLD) {
        gestureUsed = true;
        accum = 0;
        navigateToRef.current(dest);
      }
    };

    let touchStartY = 0;
    let touchFired = false;
    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; touchFired = false; };
    const onTouchMove = (e: TouchEvent) => {
      if (fromAdminUi(e)) return;
      if (navLockRef.current || sailingToPort()) { e.preventDefault(); return; }
      if (!cardVisible()) return;
      if (touchFired) { e.preventDefault(); return; }
      const dy = touchStartY - e.touches[0].clientY; // +ve = desliza hacia arriba = avanzar
      const dir = dy > 0 ? 1 : -1;
      if (innerScrollWins(dir)) return;
      const dest = activeIndexRef.current + dir;
      if (dest < 0 || dest >= N) return;
      e.preventDefault();
      if (Math.abs(dy) >= TOUCH_THRESHOLD) {
        touchFired = true;
        navigateToRef.current(dest);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [N, fromAdminUi]);

  const setCardScrollEl = useCallback((el: HTMLDivElement | null) => {
    if (el) cardScrollRef.current = el;
    else if (cardScrollRef.current && !cardScrollRef.current.isConnected) cardScrollRef.current = null;
  }, []);
  const closeCard = useCallback(() => setCardClosed(true), []);

  /* ── Render ── */
  const accent    = isDark ? "#A78BFA" : "#3D6AFF";
  const glowColor = isDark ? "rgba(167,139,250,0.6)" : "rgba(61,106,255,0.6)";
  const isMobile  = dims.w < MOBILE_MAX_W;
  const cardShown = dockedIndex >= 0 && !cardClosed;
  const boatW = isMobile ? 118 : 90;
  const boatH = isMobile ? 90 : 68;

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${totalVh}vh` }}
      aria-label="Mapa interactivo del viaje"
    >
      {/* Anclas de cada puerto: destino del snap y de los enlaces del menú */}
      {SECTIONS.map((sec, i) => (
        <div
          key={sec.id}
          id={sec.id}
          ref={(el) => { anchorRefs.current[i] = el; }}
          className="snap-start absolute w-0 h-0"
          style={{ top: `${((INTRO_VH + i * SECTION_VH + SECTION_VH * 0.5) / totalVh) * 100}%` }}
        />
      ))}

      {/* ── Visor sticky ── */}
      <div ref={viewportRef} className="map-viewport sticky top-16 w-full overflow-hidden">

        <EditButton
          title="Mapa y tema"
          sections={[
            { label: "Puertos", kind: "block", key: "home.map" },
            { label: "Imágenes", kind: "block", key: "site.theme" },
          ]}
          className="absolute top-16 left-4"
        />

        {/* Salida del mapa: la misma información como lista normal, sin scroll secuestrado */}
        <button
          type="button"
          onClick={onShowList}
          className={`absolute top-3 left-3 z-30 inline-flex items-center gap-2 min-h-11 px-4 rounded-full
            text-sm font-semibold shadow-lg backdrop-blur-md transition-colors
            ${isDark
              ? "bg-night-900/85 text-night-100 hover:bg-night-800 ring-1 ring-night-500/60"
              : "bg-white/90 text-myth-800 hover:bg-white ring-1 ring-myth-300/70"}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span aria-hidden="true" className="sm:hidden">Lista</span>
          <span className="sr-only sm:not-sr-only">Ver como lista</span>
        </button>

        {/* Fondo del mapa: color de reserva y las dos ilustraciones (el parallax lo mueve el barco) */}
        <div
          className="absolute inset-0 overflow-hidden"
          aria-hidden="true"
          style={{ backgroundColor: isDark ? "#0e1f35" : "#c2daea" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgLightRef}
            src={content.theme.mapLight}
            alt=""
            className="absolute left-0 w-full object-cover will-change-transform"
            style={{ top: "-10%", height: "120%", opacity: isDark ? 0 : 1, transition: "opacity 0.7s" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgDarkRef}
            src={content.theme.mapDark}
            alt=""
            className="absolute left-0 w-full object-cover will-change-transform"
            style={{ top: "-10%", height: "120%", opacity: isDark ? 1 : 0, transition: "opacity 0.7s" }}
          />
          <div className={`absolute inset-0 ${isDark ? "bg-black/30" : "bg-black/10"}`} />
        </div>

        {/* ── Ruta, puertos y barco ── */}
        <svg
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          viewBox={`0 0 ${dims.w} ${dims.h}`}
          role="group"
          aria-label="Puertos del mapa"
        >
          <path
            aria-hidden="true"
            d={route.d}
            fill="none"
            stroke={isDark ? "rgba(196,181,253,0.22)" : "rgba(61,106,255,0.16)"}
            strokeWidth="3"
            strokeDasharray="8 14"
            strokeLinecap="round"
          />
          {/* Estela: se dibuja hasta donde ha llegado el barco (la actualiza applyFrac) */}
          <path
            aria-hidden="true"
            ref={pathRef}
            d={route.d}
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
          />

          {waypoints.map((wp, i) => {
            const lblW  = isMobile ? 132 : 100;
            const lblH  = isMobile ? 32 : 26;
            const lblFs = isMobile ? 16 : 13;
            const lblX  = clampLabelX(wp.x, lblW, dims.w);
            const lblY  = wp.y + (isMobile ? 12 : 6);
            const hitW  = (isMobile ? 136 : 104) + Math.abs(lblX - wp.x);
            const hitH  = isMobile ? 132 : 82;
            return (
              <g
                key={i}
                className="map-port"
                role="button"
                tabIndex={0}
                aria-label={`Navegar hasta ${labels[i]}`}
                onClick={() => navigateTo(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigateTo(i); }
                }}
                style={{ cursor: "pointer", pointerEvents: "auto" }}
              >
                <rect
                  className="port-hit"
                  rx={10}
                  x={(wp.x + lblX) / 2 - hitW / 2}
                  y={wp.y - hitH * 0.56}
                  width={hitW}
                  height={hitH}
                  fill="transparent"
                />
                <PortMarker
                  src={isDark ? content.theme.markerDark : content.theme.markerLight}
                  x={wp.x}
                  y={wp.y}
                  size={isMobile ? 72 : 48}
                  glow={i === dockedIndex}
                  glowColor={glowColor}
                />
                <rect
                  x={lblX - lblW / 2} y={lblY}
                  width={lblW} height={lblH} rx={lblH / 2}
                  fill={isDark ? "rgba(11,6,24,0.85)" : "rgba(255,255,255,0.92)"}
                  stroke={accent} strokeWidth={1}
                />
                <text
                  x={lblX} y={lblY + lblH * 0.68}
                  textAnchor="middle"
                  fontSize={lblFs}
                  fontWeight="700"
                  fill={accent}
                  fontFamily="var(--font-quicksand), sans-serif"
                >
                  {labels[i]}
                </text>
              </g>
            );
          })}

          {/* Barco: applyFrac mueve el grupo exterior; el interior gira para mirar hacia donde va */}
          <g ref={boatRef} transform="translate(-200,-200)" aria-hidden="true">
            <g ref={boatFlipRef} style={{ transformOrigin: "0px 0px", transition: "transform 0.35s ease" }}>
              <image
                href={isDark ? content.theme.boatDark : content.theme.boatLight}
                x={-boatW / 2}
                y={-boatH * 0.65}
                width={boatW}
                height={boatH}
              />
            </g>
          </g>
        </svg>

        {/* ── Tarjetas: se desvanecen antes de zarpar y aparecen al atracar ── */}
        {SECTIONS.map((sec, i) => (
          <MapCard
            key={sec.id}
            index={i}
            label={labels[i]}
            show={i === dockedIndex && !cardClosed}
            isDark={isDark}
            content={content}
            scrollRef={setCardScrollEl}
            onClose={closeCard}
          />
        ))}

        {/* ── Puerto anterior / siguiente: visibles con la tarjeta abierta ── */}
        {[
          { dir: -1 as const, side: "left",  label: "Puerto anterior",  d: "M15 19l-7-7 7-7", disabled: activeIndex <= 0 },
          { dir:  1 as const, side: "right", label: "Puerto siguiente", d: "M9 5l7 7-7 7",     disabled: activeIndex >= N - 1 },
        ].map(({ dir, side, label, d, disabled }) => {
          const visible = cardShown && !disabled;
          return (
            <button
              key={side}
              type="button"
              aria-label={label}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              onClick={() => navigateTo(activeIndex + dir)}
              disabled={disabled}
              className={`absolute z-20 grid place-items-center
                bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2
                w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg backdrop-blur-md
                transition-opacity duration-300
                ${side === "left" ? "left-4 sm:left-5" : "right-4 sm:right-5"}
                ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}
                ${isDark
                  ? "bg-night-900/80 text-night-100 hover:bg-night-700 ring-1 ring-night-500/50"
                  : "bg-white/85 text-myth-700 hover:bg-white ring-1 ring-myth-300/60"}`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d={d} />
              </svg>
            </button>
          );
        })}

        {/* Reabrir la tarjeta tras cerrarla */}
        {activeIndex >= 0 && dockedIndex === activeIndex && cardClosed && (
          <button
            type="button"
            onClick={() => setCardClosed(false)}
            className={`absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20
              inline-flex items-center gap-2 min-h-11 px-5 rounded-full whitespace-nowrap
              text-sm font-semibold shadow-lg backdrop-blur-md transition-colors
              ${isDark
                ? "bg-night-700/90 text-night-100 hover:bg-night-600 ring-1 ring-night-500/50"
                : "bg-white/90 text-myth-700 hover:bg-white ring-1 ring-myth-300/60"}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.25v13m0-13C10.83 5.48 9.25 5 7.5 5S4.17 5.48 3 6.25v13C4.17 18.48 5.75 18 7.5 18s3.33.48 4.5 1.25m0-13C13.17 5.48 14.75 5 16.5 5s3.33.48 4.5 1.25v13C19.83 18.48 18.25 18 16.5 18s-3.33.48-4.5 1.25" />
            </svg>
            Ver detalle de {labels[activeIndex]}
          </button>
        )}

        {/* Anuncio para lectores de pantalla al atracar en un puerto */}
        <p className="sr-only" aria-live="polite">
          {dockedIndex >= 0 ? `Puerto ${dockedIndex + 1} de ${N}: ${labels[dockedIndex]}` : ""}
        </p>

        {/* Pista de scroll: solo antes de llegar al primer puerto */}
        <div
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full
            text-sm font-semibold backdrop-blur-sm shadow-lg select-none pointer-events-none
            transition-opacity duration-500
            ${activeIndex < 0 ? "opacity-100" : "opacity-0"}
            ${isDark ? "bg-night-900/80 text-night-200" : "bg-white/85 text-parchment-800"}`}
          aria-hidden="true"
        >
          {content.map.scrollHint}
        </div>

        {/* Puntos de progreso + flechas de dirección */}
        {activeIndex >= 0 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-20">
            <button
              type="button"
              aria-label={activeIndex > 0 ? `Sección anterior: ${labels[activeIndex - 1]}` : undefined}
              title={activeIndex > 0 ? labels[activeIndex - 1] : undefined}
              onClick={() => activeIndex > 0 && navigateTo(activeIndex - 1)}
              tabIndex={cardShown && activeIndex > 0 ? 0 : -1}
              className={[
                "grid place-items-center w-8 h-6 transition-opacity duration-300",
                cardShown && activeIndex > 0
                  ? isDark ? "opacity-70 text-night-200 hover:opacity-100 cursor-pointer" : "opacity-80 text-myth-700 hover:opacity-100 cursor-pointer"
                  : "opacity-0 pointer-events-none",
              ].join(" ")}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </button>

            <div className="flex flex-row">
              {SECTIONS.map((sec, i) => (
                <button
                  key={sec.id}
                  type="button"
                  aria-label={`Navegar hasta ${labels[i]}`}
                  aria-current={i === activeIndex}
                  onClick={() => navigateTo(i)}
                  className="group grid place-items-center w-6 h-6"
                >
                  <span
                    className={`rounded-full transition-all duration-500 group-hover:scale-125
                      ${i === activeIndex ? "w-5 h-2" : "w-2 h-2"}
                      ${isDark
                        ? i === activeIndex ? "bg-night-300" : i < activeIndex ? "bg-night-300/70" : "bg-night-300/40"
                        : cardShown
                          ? i === activeIndex ? "bg-myth-700" : i < activeIndex ? "bg-myth-700/60" : "bg-myth-700/30"
                          : i === activeIndex ? "bg-white" : i < activeIndex ? "bg-white/75" : "bg-white/50"}`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={activeIndex < N - 1 ? `Siguiente sección: ${labels[activeIndex + 1]}` : undefined}
              title={activeIndex < N - 1 ? labels[activeIndex + 1] : undefined}
              onClick={() => activeIndex < N - 1 && navigateTo(activeIndex + 1)}
              tabIndex={cardShown && activeIndex < N - 1 ? 0 : -1}
              className={[
                "grid place-items-center w-8 h-6 transition-opacity duration-300",
                cardShown && activeIndex < N - 1
                  ? isDark ? "opacity-70 text-night-200 hover:opacity-100 cursor-pointer" : "opacity-80 text-myth-700 hover:opacity-100 cursor-pointer"
                  : "opacity-0 pointer-events-none",
              ].join(" ")}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   LISTA (sin scroll secuestrado ni animación): misma información, scroll normal
   ═══════════════════════════════════════════════════════════════════════════════ */

function ScrollMapList({ content, onShowMap }: { content: MapContent; onShowMap: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const labels = [
    content.map.author, content.map.books, content.map.characters,
    content.map.news, content.map.curiosities, content.map.contact,
  ];

  return (
    <section aria-label="Contenido del viaje, en lista" className="relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onShowMap}
            className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-full text-sm font-semibold ring-1 transition-colors
              ${isDark
                ? "bg-night-900 text-night-100 hover:bg-night-800 ring-night-500/60"
                : "bg-white text-myth-800 hover:bg-myth-50 ring-myth-300/70"}`}
          >
            Ver como mapa interactivo
          </button>
        </div>

        {SECTIONS.map((sec, i) => (
          <article
            key={sec.id}
            id={sec.id}
            aria-label={labels[i]}
            className={`relative scroll-mt-20 rounded-3xl shadow-xl ring-1
              ${isDark
                ? "bg-night-900/85 text-night-100 ring-night-600/50"
                : "bg-white/90 text-parchment-900 ring-parchment-300/70"}`}
          >
            <EditButton title={labels[i]} sections={CARD_EDIT[i]} className="absolute top-3 right-3" />
            <SectionContent index={i} isDark={isDark} content={content} />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   ENTRADA: elige entre el viaje en el mapa y la lista
   ═══════════════════════════════════════════════════════════════════════════════ */

const VIEW_KEY = "mt-map-view";

export function ScrollMap({ content }: { content: MapContent }) {
  const reduced = useReducedMotion();
  // Preferencia explícita del visitante (si la hay); si no, se respeta el movimiento reducido.
  const [pref, setPref] = useState<"map" | "list" | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_KEY);
      if (saved === "map" || saved === "list") setPref(saved);
    } catch {
      /* sin almacenamiento: se usa el valor por defecto */
    }
  }, []);

  const choose = useCallback((view: "map" | "list") => {
    setPref(view);
    try {
      window.localStorage.setItem(VIEW_KEY, view);
    } catch {
      /* sin almacenamiento: la elección vale solo para esta visita */
    }
    // La página cambia de altura: se lleva al visitante al primer puerto de la nueva vista.
    requestAnimationFrame(() =>
      document.getElementById(SECTIONS[0].id)?.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  }, []);

  const view = pref ?? (reduced ? "list" : "map");

  return view === "list"
    ? <ScrollMapList content={content} onShowMap={() => choose("map")} />
    : <ScrollMapJourney content={content} onShowList={() => choose("list")} />;
}
