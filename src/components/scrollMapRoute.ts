/* ═══════════════════════════════════════════════════════════════════════════════
   Geometría de la ruta del mapa: puertos, trazado y fracción de cada puerto.
   Funciones puras (sin React) para poder probarlas y previsualizarlas.
   ═══════════════════════════════════════════════════════════════════════════════ */

export interface Pt {
  x: number;
  y: number;
}

/** Ancho a partir del cual se usa la composición de escritorio. */
export const MOBILE_MAX_W = 768;

/**
 * Posición de los 6 puertos: alternan derecha/izquierda bajando por el mapa.
 * En móvil se separan más del borde para que la etiqueta quepa entera en pantalla.
 */
export function getWaypoints(w: number, h: number): Pt[] {
  const padX = Math.max(w * 0.07, w < MOBILE_MAX_W ? 80 : 60);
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

/**
 * Ondulación de cada travesía (de la salida de un puerto a la entrada del siguiente), para que
 * la ruta serpentee como un viaje por mar en lugar de repetir la misma curva. Cada punto es [t, u, v]:
 *   t = posición a lo largo de la travesía (0 = salida, 1 = llegada)
 *   u = desplazamiento horizontal en el sentido de la marcha, en fracción del ancho
 *   v = desplazamiento vertical (positivo hacia abajo), en fracción del alto
 */
const CROSSINGS: [number, number, number][][] = [
  /* salida → 1 */ [[0.5, -0.04, -0.012]],
  /* 1 → 2 */ [[0.3, 0, 0.045], [0.7, 0, -0.035]],
  /* 2 → 3 */ [[0.5, 0.03, 0.05]],
  /* 3 → 4 */ [[0.25, 0, -0.03], [0.55, 0, 0.05], [0.82, 0, -0.022]],
  /* 4 → 5 */ [[0.45, -0.04, -0.045]],
  /* 5 → 6 */ [[0.35, 0.02, 0.04], [0.72, 0, -0.03]],
  /* 6 → llegada */ [[0.5, 0, 0.012]],
];

export interface Route {
  /** Trazado completo (atributo d del <path>). */
  d: string;
  /** Fracción de la ruta (por longitud, 0–1) en la que está cada puerto. */
  portFracs: number[];
  /** Tabla de puntos a lo largo de la ruta para situar el barco sin consultar al SVG. */
  lut: RouteLut;
}

/** Puntos muestreados de la ruta con su longitud acumulada. */
export interface RouteLut {
  xs: Float32Array;
  ys: Float32Array;
  /** Longitud acumulada hasta cada muestra, normalizada a 0–1. */
  at: Float32Array;
}

const f = (n: number) => n.toFixed(1);

type Cubic = [Pt, Pt, Pt, Pt];

/** Catmull-Rom centrípeta → segmento Bézier cúbico (sin bucles ni sobrepasos bruscos). */
function bezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt): Cubic {
  const d1 = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const d2 = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const d3 = Math.hypot(p3.x - p2.x, p3.y - p2.y);
  const a1 = Math.sqrt(d1), a2 = Math.sqrt(d2), a3 = Math.sqrt(d3);

  const c1 =
    d1 < 1e-6
      ? p1
      : {
          x: (d1 * p2.x - d2 * p0.x + (2 * d1 + 3 * a1 * a2 + d2) * p1.x) / (3 * a1 * (a1 + a2)),
          y: (d1 * p2.y - d2 * p0.y + (2 * d1 + 3 * a1 * a2 + d2) * p1.y) / (3 * a1 * (a1 + a2)),
        };
  const c2 =
    d3 < 1e-6
      ? p2
      : {
          x: (d3 * p1.x - d2 * p3.x + (2 * d3 + 3 * a3 * a2 + d2) * p2.x) / (3 * a3 * (a3 + a2)),
          y: (d3 * p1.y - d2 * p3.y + (2 * d3 + 3 * a3 * a2 + d2) * p2.y) / (3 * a3 * (a3 + a2)),
        };
  return [p1, c1, c2, p2];
}

const SAMPLES_PER_SEGMENT = 32;

function cubicAt([a, b, c, d]: Cubic, t: number): Pt {
  const u = 1 - t;
  const w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t;
  return { x: w0 * a.x + w1 * b.x + w2 * c.x + w3 * d.x, y: w0 * a.y + w1 * b.y + w2 * c.y + w3 * d.y };
}

/** Punto de la ruta en una fracción de su longitud (búsqueda binaria + interpolación). */
export function pointAt(lut: RouteLut, frac: number): Pt {
  const { xs, ys, at } = lut;
  const n = at.length;
  if (frac <= 0) return { x: xs[0], y: ys[0] };
  if (frac >= 1) return { x: xs[n - 1], y: ys[n - 1] };
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (at[mid] < frac) lo = mid; else hi = mid;
  }
  const span = at[hi] - at[lo] || 1;
  const k = (frac - at[lo]) / span;
  return { x: xs[lo] + (xs[hi] - xs[lo]) * k, y: ys[lo] + (ys[hi] - ys[lo]) * k };
}

export function buildRoute(w: number, h: number): Route {
  const mobile = w < MOBILE_MAX_W;
  const ports = getWaypoints(w, h);
  const minX = Math.min(ports[0].x, ports[1].x);
  const maxX = Math.max(ports[0].x, ports[1].x);
  // Cada puerto se rodea con una curva: se entra desde dentro y por arriba, se sale por abajo.
  const inset = mobile ? w * 0.1 : Math.min(w * 0.05, 84);
  const gap = h * (mobile ? 0.032 : 0.042);
  const mid = w / 2;
  // En escritorio el mapa es mucho más ancho que alto: las ondas necesitan más amplitud para notarse.
  const amp = mobile ? 0.8 : 1.35;

  const pts: Pt[] = [{ x: mid, y: h * 0.03 }];
  const portAt: number[] = [];
  const cross = (from: Pt, to: Pt, vias: [number, number, number][]) => {
    const dir = Math.sign(to.x - from.x) || 1;
    for (const [t, u, v] of vias) {
      const x = from.x + (to.x - from.x) * t + u * w * dir;
      pts.push({ x: Math.min(maxX, Math.max(minX, x)), y: from.y + (to.y - from.y) * t + v * amp * h });
    }
  };

  ports.forEach((p, i) => {
    const side = p.x > mid ? 1 : -1;
    const entry = { x: p.x - side * inset, y: p.y - gap };
    const exit = { x: p.x - side * inset, y: p.y + gap };
    cross(pts[pts.length - 1], entry, CROSSINGS[i]);
    pts.push(entry, p);
    portAt.push(pts.length - 1);
    pts.push(exit);
  });
  const end = { x: mid, y: h * 0.96 };
  cross(pts[pts.length - 1], end, CROSSINGS[CROSSINGS.length - 1]);
  pts.push(end);

  const cubics: Cubic[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    cubics.push(bezier(pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]));
  }
  const d =
    `M ${f(pts[0].x)},${f(pts[0].y)}` +
    cubics.map(([, c1, c2, p]) => ` C ${f(c1.x)},${f(c1.y)} ${f(c2.x)},${f(c2.y)} ${f(p.x)},${f(p.y)}`).join("");

  // Muestreo por longitud de arco: permite mover el barco a velocidad constante sin el SVG.
  const n = cubics.length * SAMPLES_PER_SEGMENT + 1;
  const xs = new Float32Array(n), ys = new Float32Array(n), at = new Float32Array(n);
  const segEnd: number[] = [];
  xs[0] = pts[0].x; ys[0] = pts[0].y;
  let len = 0, k = 1;
  for (const c of cubics) {
    for (let j = 1; j <= SAMPLES_PER_SEGMENT; j++, k++) {
      const p = cubicAt(c, j / SAMPLES_PER_SEGMENT);
      len += Math.hypot(p.x - xs[k - 1], p.y - ys[k - 1]);
      xs[k] = p.x; ys[k] = p.y; at[k] = len;
    }
    segEnd.push(len);
  }
  for (let i = 0; i < n; i++) at[i] /= len || 1;

  return {
    d,
    // El segmento idx-1 termina en pts[idx], que es el puerto.
    portFracs: portAt.map((idx) => segEnd[idx - 1] / (len || 1)),
    lut: { xs, ys, at },
  };
}

/** Centra la etiqueta en el puerto sin dejar que se salga por los bordes. */
export function clampLabelX(x: number, labelW: number, w: number, margin = 8): number {
  return Math.min(w - labelW / 2 - margin, Math.max(labelW / 2 + margin, x));
}
