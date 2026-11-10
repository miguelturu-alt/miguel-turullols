"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/context/ThemeContext";
import { SectionContent, type MapContent } from "@/components/ScrollMapCards";
import { useAdmin } from "@/components/admin/AdminContext";
import { EditButton } from "@/components/admin/EditButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ═══════════════════════════════════════════════════════════════════════════════
   SECTION CONFIG
   ═══════════════════════════════════════════════════════════════════════════════ */

interface SectionConfig {
  id: string;
  cardSide: "left" | "right";
}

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

const HEADER_H = 64; // matches h-16 (4rem) in Header.tsx

const SECTIONS: SectionConfig[] = [
  { id: "sobre-el-autor", cardSide: "left"  },
  { id: "libros",         cardSide: "right" },
  { id: "personajes",     cardSide: "left"  },
  { id: "noticias",       cardSide: "right" },
  { id: "curiosidades",   cardSide: "left"  },
  { id: "contacto",       cardSide: "right" },
];

// Each port now occupies ~one viewport of scroll (was 300vh) — this removes the
// long "dead zone" where the card sat still while the user kept scrolling.
const SECTION_VH = 100; // scroll travel per port
const INTRO_VH   = 30;  // small lead-in before the first port
const OUTRO_VH   = 60;  // tail after the last port (room + footer reach)

// Navigation tuning — the map hijacks scroll while a port's card is open and
// converts each gesture into a discrete port-to-port hop.
const FADE_MS         = 420; // card fade-out time before the boat departs
const WHEEL_THRESHOLD = 60;  // accumulated wheel delta needed to commit a hop
const TOUCH_THRESHOLD = 50;  // swipe distance (px) needed to commit a hop

/* ═══════════════════════════════════════════════════════════════════════════════
   PATH GEOMETRY
   ═══════════════════════════════════════════════════════════════════════════════ */

function getWaypoints(w: number, h: number) {
  // Markers sit at the outermost horizontal positions of each S-curve bend.
  // They alternate: far-right, far-left, far-right, far-left, far-right.
  // Ensure label rect (40 px on each side) never clips the screen edge
  const padX = Math.max(w * 0.07, 52);
  const L = padX;
  const R = w - padX;
  return [
    { x: R, y: h * 0.11 },
    { x: L, y: h * 0.26 },
    { x: R, y: h * 0.41 },
    { x: L, y: h * 0.56 },
    { x: R, y: h * 0.71 },
    { x: L, y: h * 0.86 },
  ];
}

function buildPath(w: number, h: number): string {
  // Race-track layout: smooth connecting arcs across the width, plus a U-turn
  // arc at each marker so the waypoint sits at the outer apex — never a vertex.
  //
  //  ─────────────────────────╮  ← connecting arc (crosses full width)
  //  marker (apex)            │
  //  ─────────────────────────╯  ← back out after the turn
  //
  const wps  = getWaypoints(w, h);
  const midX = w / 2;
  const inset = 72;          // px pulled back from the edge: entry/exit setback
  const vgap  = h * 0.055;  // half-height of each U-turn arc

  // For each waypoint compute entry, exit and the bezier control-x.
  // The control-x formula guarantees the t=0.5 apex lands exactly on wp.x:
  //   0.25*(wp.x−inset) + 0.75*ctrlX = wp.x  →  ctrlX = wp.x + inset/3
  const turns = wps.map((wp) => {
    const s = wp.x > midX ? 1 : -1;          // +1 right side, -1 left side
    return {
      ex    : wp.x - s * inset,               // entry & exit share same x
      entryY: wp.y - vgap,
      exitY : wp.y + vgap,
      ctrlX : wp.x + s * (inset / 3),         // pushes apex exactly to wp.x
    };
  });

  // S-curve connector between two points
  const connect = (fx: number, fy: number, tx: number, ty: number): string => {
    const dy  = ty - fy;
    const c1x = fx + (midX - fx) * 0.35;
    const c1y = fy + dy * 0.45;
    const c2x = tx + (midX - tx) * 0.35;
    const c2y = ty - dy * 0.45;
    return ` C ${c1x.toFixed(1)},${c1y.toFixed(1)}`
         + ` ${c2x.toFixed(1)},${c2y.toFixed(1)}`
         + ` ${tx.toFixed(1)},${ty.toFixed(1)}`;
  };

  const start = { x: midX, y: h * 0.03 };
  const end   = { x: midX, y: h * 0.96 };

  let d = `M ${start.x.toFixed(1)},${start.y.toFixed(1)}`;
  d += connect(start.x, start.y, turns[0].ex, turns[0].entryY);

  for (let i = 0; i < turns.length; i++) {
    const t = turns[i];
    // U-turn arc: entry → (apex at wp) → exit — symmetric control points
    d += ` C ${t.ctrlX.toFixed(1)},${t.entryY.toFixed(1)}`
       + ` ${t.ctrlX.toFixed(1)},${t.exitY.toFixed(1)}`
       + ` ${t.ex.toFixed(1)},${t.exitY.toFixed(1)}`;
    // Connect to next turn's entry, or to the end
    const nx = i + 1 < turns.length ? turns[i + 1].ex     : end.x;
    const ny = i + 1 < turns.length ? turns[i + 1].entryY : end.y;
    d += connect(t.ex, t.exitY, nx, ny);
  }

  return d;
}

/* ═══════════════════════════════════════════════════════════════════════════════
   INLINE SVG MARKERS
   ═══════════════════════════════════════════════════════════════════════════════ */

function TempleMarker({ src, x, y, size = 52, glow = false }: { src: string; x: number; y: number; size?: number; glow?: boolean }) {
  return (
    <image
      href={src}
      x={x - size / 2}
      y={y - size * 0.9}
      width={size}
      height={size}
      style={glow ? { filter: "drop-shadow(0 0 10px rgba(61,106,255,0.6))" } : undefined}
    />
  );
}

function NorseHouseMarker({ src, x, y, size = 52, glow = false }: { src: string; x: number; y: number; size?: number; glow?: boolean }) {
  return (
    <image
      href={src}
      x={x - size / 2}
      y={y - size * 0.9}
      width={size}
      height={size}
      style={glow ? { filter: "drop-shadow(0 0 10px rgba(167,139,250,0.6))" } : undefined}
    />
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   TRAVELER BOAT
   ═══════════════════════════════════════════════════════════════════════════════ */

function TravelerBoat({ pathRef, fraction, totalLen, isDark, boatSrc, isMobile = false }: {
  pathRef: React.RefObject<SVGPathElement | null>;
  fraction: number;
  totalLen: number;
  isDark: boolean;
  boatSrc: { light: string; dark: string };
  isMobile?: boolean;
}) {
  const [pos, setPos]                 = useState({ x: -200, y: -200 });
  const [facingRight, setFacingRight] = useState(true);
  const lastX = useRef<number | null>(null);

  useEffect(() => {
    const p = pathRef.current;
    if (!p || totalLen === 0) return;
    const f  = Math.min(1, Math.max(0, fraction));
    const pt = p.getPointAtLength(totalLen * f);
    setPos({ x: pt.x, y: pt.y });
    // Face the direction of travel, derived from horizontal movement along the path.
    if (lastX.current !== null) {
      const dx = pt.x - lastX.current;
      if      (dx >  0.6) setFacingRight(true);
      else if (dx < -0.6) setFacingRight(false);
    }
    lastX.current = pt.x;
  }, [pathRef, fraction, totalLen]);

  const W = isMobile ? 118 : 90;
  const H = isMobile ? 90  : 68;
  const imgSrc = isDark ? boatSrc.dark : boatSrc.light;

  return (
    <g
      aria-hidden="true"
      style={{
        transformOrigin: `${pos.x}px ${pos.y}px`,
        transform: facingRight ? "scaleX(1)" : "scaleX(-1)",
        transition: "transform 0.3s ease",
      }}
    >
      <image
        href={imgSrc}
        x={pos.x - W / 2}
        y={pos.y - H * 0.65}
        width={W}
        height={H}
      />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   MAIN SCROLL MAP
   ═══════════════════════════════════════════════════════════════════════════════ */

function ScrollMapJourney({ content, onShowList }: { content: MapContent; onShowList: () => void }) {
  const { theme }    = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef      = useRef<SVGPathElement>(null);
  const anchorRefs   = useRef<(HTMLDivElement | null)[]>([]);

  const [progress,    setProgress]    = useState(0);
  const [dims,        setDims]         = useState({ w: 1440, h: 900 });
  const [totalLen,    setTotalLen]    = useState(0);
  // Fraction along the path (0–1) where each waypoint/marker sits
  const [markerFracs, setMarkerFracs] = useState<number[]>([]);
  // Index of the port the map is currently resting on (-1 = before the first port)
  const [activeIndex, setActiveIndex] = useState(-1);
  // Eased position of the boat along the path (0–1) — animated, not tied to raw scroll
  const [boatFrac,    setBoatFrac]    = useState(0);
  // Whether the user dismissed the current port's detail card (frees the page/map)
  const [cardClosed,  setCardClosed]  = useState(false);
  // Which section's card is rendered visible (-1 = none). It is forced to -1
  // during a hop so the card fades out, stays hidden while the boat travels, and
  // only fades back in once the boat docks at the destination port.
  const [displayedIndex, setDisplayedIndex] = useState(-1);
  // Se pone a true tras el primer salto: a partir de ahí se oculta la ayuda de navegación.
  const [hasNavigated, setHasNavigated] = useState(false);

  const isDark  = theme === "dark";
  const N       = SECTIONS.length;
  const labels  = [
    content.map.author, content.map.books, content.map.characters,
    content.map.news, content.map.curiosities, content.map.contact,
  ];
  const totalVh = INTRO_VH + N * SECTION_VH + OUTRO_VH;

  /* ── Derived values used in effects below (must precede useEffect calls) ── */
  const targetFrac = activeIndex < 0 ? 0 : (markerFracs[activeIndex] ?? 0);
  const arrived    = activeIndex >= 0 && markerFracs.length > 0 && Math.abs(boatFrac - targetFrac) < 0.012;

  /* ── Boat easing: glide toward the active port so the journey is always visible ── */
  const targetFracRef = useRef(0);
  const boatRef       = useRef(0);
  const rafRef        = useRef<number | null>(null);
  const lastStateRef  = useRef(0); // Track last state value to avoid thrashing

  const animateRef = useRef<(() => void) | null>(null);

  /* ── Navigation state machine (scroll hijack + sequenced fade/travel) ── */
  const navLockRef        = useRef(false);   // true while a hop is in flight
  const destRef           = useRef(-1);      // port the in-flight hop targets
  const accumRef          = useRef(0);       // accumulated wheel delta at a boundary
  const cardScrollRef     = useRef<HTMLDivElement | null>(null); // visible card scroller
  const navigateToRef     = useRef<(i: number) => void>(() => {});
  // Mirror refs so the once-attached wheel/touch listeners read fresh values.
  const displayedIndexRef = useRef(displayedIndex);
  const cardClosedRef     = useRef(cardClosed);
  const activeIndexRef    = useRef(activeIndex);
  // Mientras el panel de edición está abierto, el mapa no interpreta rueda, gestos ni teclas como navegación.
  const { drawerOpen: adminDrawerOpen } = useAdmin();
  const adminDrawerOpenRef = useRef(adminDrawerOpen);
  adminDrawerOpenRef.current = adminDrawerOpen;
  const fromAdminUi = useCallback(
    (e: Event) => adminDrawerOpenRef.current || Boolean((e.target as Element | null)?.closest?.("[data-admin-ui]")),
    [],
  );
  displayedIndexRef.current = displayedIndex;
  cardClosedRef.current     = cardClosed;
  activeIndexRef.current    = activeIndex;

  // Define animate once at mount using useCallback without recursion
  useEffect(() => {
    const animate = () => {
      const target = targetFracRef.current;
      const cur    = boatRef.current;
      const diff   = target - cur;
      if (Math.abs(diff) < 0.0006) {
        boatRef.current = target;
        flushSync(() => setBoatFrac(target));
        lastStateRef.current = target;
        rafRef.current = null;
        return;
      }
      const next = cur + diff * 0.1; // exponential ease → ~0.6–0.9s per hop
      boatRef.current = next;
      // Only sync state if value changed significantly to avoid excessive updates
      if (Math.abs(next - lastStateRef.current) > 0.002) {
        flushSync(() => setBoatFrac(next));
        lastStateRef.current = next;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    animateRef.current = animate;
  }, []);

  /* ── Viewport size ── */
  useEffect(() => {
    const update = () => setDims({ w: window.innerWidth, h: window.innerHeight - HEADER_H });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ── Enable scroll-snap on <html> only while this map is mounted ── */
  useEffect(() => {
    document.documentElement.classList.add("snap-y");
    return () => document.documentElement.classList.remove("snap-y");
  }, []);

  /* ── Measure path length + each marker's fraction along the path ── */
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const id = requestAnimationFrame(() => {
      const len = p.getTotalLength();
      setTotalLen(len);
      const wps = getWaypoints(dims.w, dims.h);
      const SAMPLES = 600;
      const fracs = wps.map((wp) => {
        let bestFrac = 0, bestDist = Infinity;
        for (let j = 0; j <= SAMPLES; j++) {
          const t  = j / SAMPLES;
          const pt = p.getPointAtLength(t * len);
          const d  = Math.hypot(pt.x - wp.x, pt.y - wp.y);
          if (d < bestDist) { bestDist = d; bestFrac = t; }
        }
        return bestFrac;
      });
      setMarkerFracs(fracs);
    });
    return () => cancelAnimationFrame(id);
  }, [dims]);

  /* ── Scroll → nearest port (activeIndex) + parallax progress ── */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    function onScroll() {
      if (!container) return;
      const rect       = container.getBoundingClientRect();
      const scrollable = container.offsetHeight - (window.innerHeight - HEADER_H);
      const scrolled   = Math.max(0, HEADER_H - rect.top);
      setProgress(scrollable > 0 ? Math.min(1, scrolled / scrollable) : 0);

      // Active port = the anchor whose top is closest to the snap line (header).
      const anchors   = anchorRefs.current;
      const sectionPx = (window.innerHeight * SECTION_VH) / 100;
      const firstTop  = anchors[0]?.getBoundingClientRect().top;
      if (firstTop == null) return;
      if (firstTop - HEADER_H > sectionPx * 0.5) { setActiveIndex(-1); return; }
      let best = 0, bestD = Infinity;
      for (let i = 0; i < anchors.length; i++) {
        const a = anchors[i];
        if (!a) continue;
        const d = Math.abs(a.getBoundingClientRect().top - HEADER_H);
        if (d < bestD) { bestD = d; best = i; }
      }
      setActiveIndex(best);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ── Point the boat at the active port whenever it (or the geometry) changes ── */
  useEffect(() => {
    if (markerFracs.length === 0) return;
    targetFracRef.current = activeIndex < 0 ? 0 : markerFracs[activeIndex];
    if (rafRef.current == null && animateRef.current) {
      rafRef.current = requestAnimationFrame(animateRef.current);
    }
  }, [activeIndex, markerFracs]);

  useEffect(() => () => { if (rafRef.current != null) cancelAnimationFrame(rafRef.current); }, []);

  /* ── Reopen the detail whenever the active port changes ── */
  useEffect(() => { setCardClosed(false); }, [activeIndex]);

  /* ── Reveal a card only when the boat has actually docked at its port. During a
     hop the card stays hidden (displayedIndex = -1) so the boat travels over a
     clear map; on arrival at the intended destination we fade the new card in
     and release the lock. Outside a hop, arrival simply shows the docked port. ── */
  useEffect(() => {
    if (activeIndex < 0) {
      if (!navLockRef.current) setDisplayedIndex(-1);
      return;
    }
    if (!arrived || cardClosed) return;
    if (navLockRef.current) {
      if (activeIndex === destRef.current) {
        setDisplayedIndex(activeIndex);
        navLockRef.current = false;
      }
    } else {
      setDisplayedIndex(activeIndex);
    }
  }, [arrived, activeIndex, cardClosed]);

  /* ── Navigation: fade the current card out first, then send the boat on its way.
     The boat only departs once the previous section has fully faded, so the
     journey is always seen over the map (never under a card). ── */
  const navigateTo = useCallback((i: number) => {
    if (i < 0 || i >= N) return;
    if (navLockRef.current) return;
    if (i === displayedIndexRef.current && !cardClosedRef.current) return;

    navLockRef.current = true;
    setHasNavigated(true);
    destRef.current    = i;
    accumRef.current   = 0;
    setCardClosed(false);

    const hadCard = displayedIndexRef.current >= 0;
    setDisplayedIndex(-1); // phase 1 — fade out

    // phase 2 — depart after the fade completes (or immediately if no card was up)
    window.setTimeout(() => {
      const el = anchorRefs.current[i];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, hadCard ? FADE_MS : 0);

    // Safety valve: never stay locked if an arrival is somehow missed.
    window.setTimeout(() => { navLockRef.current = false; }, 2600);
  }, [N]);
  navigateToRef.current = navigateTo;

  /* ── Arrow keys step between ports ── */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if ((document.activeElement as HTMLElement | null)?.isContentEditable) return;
      if (fromAdminUi(e)) return;
      if (activeIndex < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (activeIndex < N - 1) { e.preventDefault(); navigateTo(activeIndex + 1); }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (activeIndex > 0) { e.preventDefault(); navigateTo(activeIndex - 1); }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, N, navigateTo, fromAdminUi]);

  /* ── Scroll hijack: while a port's card is open, convert wheel/touch gestures
     into discrete port hops instead of letting the page scroll "in the void".
     The open card's own vertical scroll takes priority — only once it reaches
     its top/bottom does a further gesture commit a hop to the next port. ── */
  useEffect(() => {
    // Should the gesture scroll the card's inner content instead of hopping?
    const innerScrollWins = (dir: number): boolean => {
      const card = cardScrollRef.current;
      if (!card) return false;
      const atTop    = card.scrollTop <= 0;
      const atBottom = Math.ceil(card.scrollTop + card.clientHeight) >= card.scrollHeight - 1;
      return dir > 0 ? !atBottom : !atTop;
    };

    const onWheel = (e: WheelEvent) => {
      if (fromAdminUi(e) || e.ctrlKey) return;                         // edición o zoom del navegador: el mapa no interviene
      if (navLockRef.current) { e.preventDefault(); return; }          // mid-hop: swallow
      if (displayedIndexRef.current < 0 || cardClosedRef.current) return; // no card: free scroll
      const dir = e.deltaY > 0 ? 1 : -1;
      if (innerScrollWins(dir)) return;                                // let the card scroll
      const dest = activeIndexRef.current + dir;
      if (dest < 0 || dest >= N) return;                               // at an end: let the page leave
      e.preventDefault();
      accumRef.current += Math.abs(e.deltaY);
      if (accumRef.current >= WHEEL_THRESHOLD) {
        accumRef.current = 0;
        navigateToRef.current(dest);
      }
    };

    let touchStartY = 0;
    let touchFired  = false;
    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; touchFired = false; };
    const onTouchMove = (e: TouchEvent) => {
      if (fromAdminUi(e)) return;
      if (navLockRef.current) { e.preventDefault(); return; }
      if (displayedIndexRef.current < 0 || cardClosedRef.current) return;
      const dy  = touchStartY - e.touches[0].clientY; // +ve = swipe up = advance
      const dir = dy > 0 ? 1 : -1;
      if (innerScrollWins(dir)) return;
      const dest = activeIndexRef.current + dir;
      if (dest < 0 || dest >= N) return;
      e.preventDefault();
      if (!touchFired && Math.abs(dy) >= TOUCH_THRESHOLD) {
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

  /* ── Derived render state ── */
  const waypoints = useMemo(() => getWaypoints(dims.w, dims.h), [dims]);
  const pathD     = useMemo(() => buildPath(dims.w, dims.h), [dims]);
  const drawn     = totalLen * boatFrac;
  const accent    = isDark ? "#A78BFA" : "#3D6AFF";
  const isMobile  = dims.w < 768; // bigger markers, labels & boat on small screens

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${totalVh}vh` }}
      aria-label="Mapa interactivo del viaje"
    >
      {/* Snap anchors — one per port; also the targets for header/CTA hash links */}
      {SECTIONS.map((sec, i) => (
        <div
          key={sec.id}
          id={sec.id}
          ref={(el) => { anchorRefs.current[i] = el; }}
          className="snap-start absolute w-0 h-0"
          style={{ top: `${((INTRO_VH + i * SECTION_VH + SECTION_VH * 0.5) / totalVh) * 100}%` }}
        />
      ))}

      {/* ── Sticky viewport ── */}
      <div className="map-viewport sticky top-16 w-full overflow-hidden">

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

        {/* Map backgrounds — colour fallback first, then parallax images on top */}
        <div
          className="absolute inset-0 overflow-hidden"
          aria-hidden="true"
          style={{ backgroundColor: isDark ? "#0e1f35" : "#c2daea" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={content.theme.mapLight}
            alt=""
            style={{
              position: "absolute",
              top: "-10%",
              left: 0,
              width: "100%",
              height: "120%",
              objectFit: "cover",
              objectPosition: "center center",
              transform: `translateY(${progress * -20}%)`,
              opacity: isDark ? 0 : 1,
              transition: "opacity 0.7s",
              willChange: "transform",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={content.theme.mapDark}
            alt=""
            style={{
              position: "absolute",
              top: "-10%",
              left: 0,
              width: "100%",
              height: "120%",
              objectFit: "cover",
              objectPosition: "center center",
              transform: `translateY(${progress * -20}%)`,
              opacity: isDark ? 1 : 0,
              transition: "opacity 0.7s",
              willChange: "transform",
            }}
          />
          {/* Readability overlay */}
          <div className={`absolute inset-0 ${isDark ? "bg-black/30" : "bg-black/10"}`} />
        </div>

        {/* ── SVG path & markers ── */}
        <svg
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          viewBox={`0 0 ${dims.w} ${dims.h}`}
          role="group"
          aria-label="Puertos del mapa"
        >
          <path
            aria-hidden="true"
            d={pathD}
            fill="none"
            stroke={isDark ? "rgba(196,181,253,0.18)" : "rgba(61,106,255,0.12)"}
            strokeWidth="3"
            strokeDasharray="8 14"
            strokeLinecap="round"
          />
          <path
            aria-hidden="true"
            ref={pathRef}
            d={pathD}
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={totalLen || 99999}
            strokeDashoffset={Math.max(0, totalLen - drawn)}
            style={{ transition: "stroke-dashoffset 0.08s linear" }}
          />

          {waypoints.map((wp, i) => {
            const isGlowing = i === activeIndex && arrived;
            // Markers, labels and hit areas scale up on mobile for easier tapping.
            const mSize = isGlowing ? (isMobile ? 84 : 58) : (isMobile ? 72 : 48);
            const lblW  = isMobile ? 132 : 100;
            const lblH  = isMobile ? 32  : 26;
            const lblY  = wp.y + (isMobile ? 12 : 6);
            const lblFs = isMobile ? 16 : 13;
            const hitW  = isMobile ? 136 : 104;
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
                style={{
                  cursor: "pointer",
                  pointerEvents: "auto",
                  transformOrigin: `${wp.x}px ${wp.y}px`,
                  transition: `transform 0.5s cubic-bezier(0.16,1,0.3,1)`,
                }}
              >
                {/* Transparent hit area (marker + label) */}
                <rect className="port-hit" rx={10} x={wp.x - hitW / 2} y={wp.y - hitH * 0.56} width={hitW} height={hitH} fill="transparent" />
                {isDark
                  ? <NorseHouseMarker src={content.theme.markerDark} x={wp.x} y={wp.y} size={mSize} glow={isGlowing} />
                  : <TempleMarker     src={content.theme.markerLight} x={wp.x} y={wp.y} size={mSize} glow={isGlowing} />
                }
                <rect
                  x={wp.x - lblW / 2} y={lblY}
                  width={lblW} height={lblH} rx={lblH / 2}
                  fill={isDark ? "rgba(11,6,24,0.85)" : "rgba(255,255,255,0.9)"}
                  stroke={accent} strokeWidth={1}
                />
                <text
                  x={wp.x} y={lblY + lblH * 0.68}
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

          <TravelerBoat pathRef={pathRef} fraction={boatFrac} totalLen={totalLen} isDark={isDark}
            boatSrc={{ light: content.theme.boatLight, dark: content.theme.boatDark }} isMobile={isMobile} />
        </svg>

        {/* ── Content panels — full-screen, cross-fade when the boat changes port ── */}
        {SECTIONS.map((sec, i) => {
          // show = the docked port's card. displayedIndex is -1 throughout a hop,
          // so the outgoing card fades out before the boat leaves and the incoming
          // card only fades in once the boat has docked — no card over the journey.
          const show = i === displayedIndex && !cardClosed;
          return (
            <div
              key={sec.id}
              role="region"
              aria-label={labels[i]}
              aria-hidden={!show}
              inert={!show}
              className={`absolute inset-0 flex${show ? "" : " pointer-events-none"}`}
              style={{ opacity: show ? 1 : 0, transition: "opacity 0.42s ease" }}
            >
              <div
                ref={show ? cardScrollRef : undefined}
                className={`map-card w-full overflow-y-auto shadow-2xl backdrop-blur-xl
                  ${isDark
                    ? "bg-night-900/82 text-night-100"
                    : "bg-white/82 text-parchment-900"}`}
                style={{ height: "100%" }}
              >
                {/* Constrain width on large screens; min-h-full ensures overflow scrolls the card */}
                <div className="max-w-xl xl:max-w-2xl mx-auto min-h-full flex flex-col justify-center py-14">
                  <SectionContent index={i} isDark={isDark} content={content} />
                </div>
              </div>

              <EditButton title={labels[i]} sections={CARD_EDIT[i]} className="absolute top-4 right-16" />

              {/* Close button — pinned to the viewport corner, frees the map/page underneath */}
              <button
                type="button"
                aria-label="Cerrar detalle"
                tabIndex={show ? 0 : -1}
                onClick={() => { setCardClosed(true); setDisplayedIndex(-1); }}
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
          );
        })}

        {/* ── Prev / Next port navigation — appears once a port's detail is open ── */}
        {[
          { dir: -1 as const, side: "left",  label: "Puerto anterior",  d: "M15 19l-7-7 7-7", disabled: activeIndex <= 0 },
          { dir:  1 as const, side: "right", label: "Puerto siguiente", d: "M9 5l7 7-7 7",     disabled: activeIndex >= N - 1 },
        ].map(({ dir, side, label, d, disabled }) => (
          <button
            key={side}
            type="button"
            aria-label={label}
            onClick={() => navigateTo(activeIndex + dir)}
            disabled={disabled}
            className={`absolute z-20 grid place-items-center
              bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2
              w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg backdrop-blur-md
              transition-all duration-300
              ${side === "left" ? "left-4 sm:left-5" : "right-4 sm:right-5"}
              ${arrived && !cardClosed && !disabled ? "opacity-100" : "opacity-0 pointer-events-none"}
              ${isDark
                ? "bg-night-900/80 text-night-100 hover:bg-night-700 ring-1 ring-night-500/50"
                : "bg-white/85 text-myth-700 hover:bg-white ring-1 ring-myth-300/60"}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d={d} />
            </svg>
          </button>
        ))}

        {/* Reopen detail — shown after the card is closed, so the user can return to it */}
        {activeIndex >= 0 && arrived && cardClosed && (
          <button
            type="button"
            onClick={() => { setCardClosed(false); setDisplayedIndex(activeIndex); }}
            className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-20
              inline-flex items-center gap-2 px-5 py-2.5 rounded-full
              text-sm font-semibold shadow-lg backdrop-blur-md transition-all duration-300
              hover:-translate-y-0.5
              ${isDark
                ? "bg-night-700/90 text-night-100 hover:bg-night-600 ring-1 ring-night-500/50"
                : "bg-white/90 text-myth-700 hover:bg-white ring-1 ring-myth-300/60"}`}
          >
            <span aria-hidden="true">📖</span>
            Ver detalle de {labels[activeIndex]}
          </button>
        )}

        {/* Anuncio para lectores de pantalla al cambiar de puerto */}
        <p className="sr-only" aria-live="polite">
          {displayedIndex >= 0 ? `Puerto ${displayedIndex + 1} de ${N}: ${labels[displayedIndex]}` : ""}
        </p>

        {/* Ayuda de navegación: se queda visible hasta el primer salto */}
        {activeIndex >= 0 && arrived && !cardClosed && !hasNavigated && (
          <div
            aria-hidden="true"
            className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 max-w-[min(26rem,calc(100%-9rem))] sm:max-w-md
              px-4 py-2 rounded-2xl text-sm font-semibold text-center shadow-lg backdrop-blur-md select-none pointer-events-none
              ${isDark ? "bg-night-900/90 text-night-100" : "bg-white/90 text-parchment-900"}`}
          >
            Puerto {activeIndex + 1} de {N}
            <span className="block font-medium">
              <span className="sm:hidden">Desliza para seguir</span>
              <span className="hidden sm:inline">Desliza, usa las flechas o pulsa un puerto</span>
            </span>
          </div>
        )}

        {/* Scroll hint */}
        <div
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full
            text-sm font-semibold backdrop-blur-sm shadow-lg select-none pointer-events-none
            transition-opacity duration-700
            ${progress > 0.03 ? "opacity-0" : "opacity-100"}
            ${isDark ? "bg-night-900/80 text-night-200" : "bg-white/85 text-parchment-800"}`}
          aria-hidden="true"
        >
          {content.map.scrollHint}
        </div>

        {/* Section progress dots + scroll direction cues */}
        {activeIndex >= 0 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-20">

            {/* Scroll-up cue — indicates a previous section exists */}
            <button
              type="button"
              aria-label={activeIndex > 0 ? `Sección anterior: ${labels[activeIndex - 1]}` : undefined}
              title={activeIndex > 0 ? labels[activeIndex - 1] : undefined}
              onClick={() => activeIndex > 0 && navigateTo(activeIndex - 1)}
              tabIndex={arrived && activeIndex > 0 ? 0 : -1}
              className={[
                "grid place-items-center w-8 h-6 transition-all duration-500 hover:scale-125",
                arrived && activeIndex > 0
                  ? isDark ? "opacity-70 text-night-200 hover:opacity-100 cursor-pointer" : "opacity-70 text-white hover:opacity-100 cursor-pointer"
                  : "opacity-0 pointer-events-none",
              ].join(" ")}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </button>

            {/* Dots row */}
            <div className="flex flex-row">
              {SECTIONS.map((sec, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Navegar hasta ${labels[i]}`}
                  aria-current={i === activeIndex}
                  onClick={() => navigateTo(i)}
                  className="group grid place-items-center w-6 h-6"
                >
                  <span
                    className={`rounded-full transition-all duration-500 group-hover:scale-125
                      ${ i === activeIndex
                        ? isDark ? "w-5 h-2 bg-night-300" : "w-5 h-2 bg-white"
                        : i < activeIndex
                          ? isDark ? "w-2 h-2 bg-night-300/70" : "w-2 h-2 bg-white/75"
                          : isDark ? "w-2 h-2 bg-night-300/40" : "w-2 h-2 bg-white/50"
                      }`}
                  />
                </button>
              ))}
            </div>

            {/* Scroll-down cue — indicates a next section exists */}
            <button
              type="button"
              aria-label={activeIndex < N - 1 ? `Siguiente sección: ${labels[activeIndex + 1]}` : undefined}
              title={activeIndex < N - 1 ? labels[activeIndex + 1] : undefined}
              onClick={() => activeIndex < N - 1 && navigateTo(activeIndex + 1)}
              tabIndex={arrived && activeIndex < N - 1 ? 0 : -1}
              className={[
                "grid place-items-center w-8 h-6 transition-all duration-500 hover:scale-125",
                arrived && activeIndex < N - 1
                  ? isDark ? "opacity-70 text-night-200 hover:opacity-100 cursor-pointer" : "opacity-70 text-white hover:opacity-100 cursor-pointer"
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
    // La página cambia de altura: se vuelve al inicio de la sección para no perder la posición.
    requestAnimationFrame(() => document.getElementById("inicio")?.scrollIntoView({ block: "start" }));
  }, []);

  const view = pref ?? (reduced ? "list" : "map");

  return view === "list"
    ? <ScrollMapList content={content} onShowMap={() => choose("map")} />
    : <ScrollMapJourney content={content} onShowList={() => choose("list")} />;
}
