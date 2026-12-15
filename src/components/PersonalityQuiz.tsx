line1
  if (x) {
    y();
  }
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type CharKey = "odiseo" | "mareticles" | "telemaco";

const KEYS: CharKey[] = ["odiseo", "mareticles", "telemaco"];

const CHARS: Record<
  CharKey,
  { name: string; emoji: string; role: string; lema: string; text: string; strengths: string[]; ojo: string; moment: string; color: string; bar: string; ring: string }
> = {
  odiseo: {
    name: "Odiseo",
    emoji: "⚔️",
    role: "Rey de Ítaca",
    lema: "«Tengo un plan.»",
    text: "Tu superpoder no es la fuerza ni la magia: es la cabeza. Donde los demás ven un problema sin salida, tú ves un plan. Observas, piensas y das con la idea que nadie esperaba (¿un caballo de madera gigante? ¿decirle a un cíclope que te llamas Nadie?). Y aunque vivas mil aventuras, nunca olvidas lo que más te importa: tu casa y tu gente.",
    strengths: ["Astucia", "Ingenio", "Prudencia", "Amor por los tuyos"],
    ojo: "Le das tantas vueltas a las cosas que a veces te cuesta decidir, y te empeñas en cargar con todo sin pedir ayuda. Acuérdate del ánfora de Eolo: tras seis días sin dormir para vigilarla, Odiseo acabó creyéndose un canguro.",
    moment: "Cuando Odiseo engaña al cíclope Polifemo diciéndole que se llama Nadie.",
    color: "text-azure-600 dark:text-azure-300",
    bar: "bg-azure-500",
    ring: "border-azure-500",
  },
  mareticles: {
    name: "Mareticles",
    emoji: "✨",
    role: "Mejor amiga de Odiseo",
    lema: "«Mala idea. Muy mala idea.»",
    text: "Tienes energía para dar y regalar y un corazón del tamaño de un trirreme. Dices lo que piensas sin rodeos y nunca abandonas a los tuyos: cuando el grupo se viene abajo, tú das el abrazo, cuentas la historia o haces la broma que lo arregla todo. Y si hay que plantar cara a un gigantón, ¡que se prepare!",
    strengths: ["Valentía", "Sinceridad", "Lealtad", "Sentido del humor"],
    ojo: "Tu genio se enciende en un segundo y a veces te lanzas sin pensar. Recuerda la isla de los lotófagos: no todo lo que tiene buena pinta es buena idea.",
    moment: "Cuando Mareticles esconde todas las espadas del campamento para evitar el ataque a Ísmaro.",
    color: "text-myth-500 dark:text-myth-300",
    bar: "bg-myth-400",
    ring: "border-myth-400",
  },
  telemaco: {
    name: "Telémaco",
    emoji: "⛵",
    role: "Príncipe de Ítaca",
    lema: "«¿Y si lo intento?»",
    text: "Escuchas antes de hablar, tienes buen corazón y te importa de verdad que las cosas sean justas. Puede que a veces te cueste dar el primer paso, pero cuando lo das, sorprendes a todo el mundo. Como Telémaco, que salió de Ítaca siendo tímido y volvió con un valor que nadie esperaba.",
    strengths: ["Bondad", "Justicia", "Prudencia", "Valor que crece"],
    ojo: "A veces dudas de ti y te dejas llevar por lo que dicen los demás. Confía en tu criterio: llevas dentro mucha más fuerza de la que crees.",
    moment: "Cuando Telémaco entra en el salón del palacio y planta cara a los pretendientes.",
    color: "text-forest-700 dark:text-forest-300",
    bar: "bg-forest-500",
    ring: "border-forest-500",
  },
};

const QUESTIONS: { q: string; a: Record<CharKey, string> }[] = [
  { q: "Tu barco llega a una isla desconocida. ¿Qué es lo primero que haces?", a: {
    odiseo: "Subo a una roca alta para observarlo todo y trazar un plan.",
    mareticles: "¡Salto del barco y me pongo a explorar sin perder un segundo!",
    telemaco: "Busco a alguien de la isla y le pregunto, con educación, quién vive allí." } },
  { q: "Tus compañeros quieren hacer algo que te parece malísima idea. ¿Qué haces?", a: {
    odiseo: "Les escucho, le doy mil vueltas… y busco un plan para que salga lo mejor posible.",
    mareticles: "Lo digo bien claro: «Mala idea. Muy mala idea. Pésima idea».",
    telemaco: "Me cuesta llevar la contraria, pero explico con calma por qué no me convence." } },
  { q: "Un gigante te cierra el paso. ¿Cuál es tu arma secreta?", a: {
    odiseo: "Mi cabeza: un truco que no vea venir.",
    mareticles: "Mi rapidez: me lanzo a por sus rodillas antes de que se dé cuenta.",
    telemaco: "Mi entrenamiento: respiro hondo, recuerdo los consejos y hago lo que he practicado tantas veces." } },
  { q: "Alguien de tu grupo está muy triste. ¿Qué haces?", a: {
    odiseo: "Averiguo qué le pasa exactamente y pienso cómo solucionarlo.",
    mareticles: "Le doy un abrazo enorme y le cuento una historia para animarle.",
    telemaco: "Me siento a su lado y le escucho todo el tiempo que haga falta." } },
  { q: "Toca hacer un trabajo en grupo. ¿Qué papel acabas teniendo?", a: {
    odiseo: "Organizo el plan y reparto las tareas.",
    mareticles: "Pongo la energía… y hago reír a todo el mundo.",
    telemaco: "Ayudo a quien se ha quedado atrás o no se atreve a hablar." } },
  { q: "En una isla te ofrecen un fruto delicioso. Dicen que quien lo prueba ya no quiere volver a casa. ¿Qué haces?", a: {
    odiseo: "Ni hablar. Aquí hay gato encerrado.",
    mareticles: "¡Qué buena pinta! Un mordisquito no hará daño…",
    telemaco: "Pregunto antes qué efectos tiene. Más vale prevenir." } },
  { q: "Si llevaras una frase grabada en tu escudo, ¿cuál sería?", a: {
    odiseo: "«Más vale maña que fuerza.»",
    mareticles: "«A mis amigos, ni tocarlos.»",
    telemaco: "«El valor también se aprende.»" } },
  { q: "Cuando tienes miedo…", a: {
    odiseo: "No se me nota: sigo pensando hasta dar con la salida.",
    mareticles: "¿Miedo? Lo convierto en energía y me lanzo.",
    telemaco: "Me tiemblan las piernas, pero doy el paso igualmente." } },
];

// Most points wins; on a tie, the tied character picked most recently wins.
export function quizWinner(answers: CharKey[]) {
  const n: Record<CharKey, number> = { odiseo: 0, mareticles: 0, telemaco: 0 };
  answers.forEach((k) => n[k]++);
  const top = Math.max(...KEYS.map((k) => n[k]));
  const tied = KEYS.filter((k) => n[k] === top);
  let w = tied[0];
  for (let j = answers.length - 1; j >= 0; j--) {
    if (tied.includes(answers[j])) { w = answers[j]; break; }
  }
  return { winner: w, counts: n };
}

// Percentages that add up to 100, rounding in the winner's favour.
function percents(n: Record<CharKey, number>, total: number, w: CharKey) {
  const r = KEYS.map((k) => ({ k, v: (n[k] * 100) / total, f: Math.floor((n[k] * 100) / total) }));
  let left = 100 - r.reduce((s, x) => s + x.f, 0);
  [...r]
    .sort((a, b) => b.v - b.f - (a.v - a.f) || Number(b.k === w) - Number(a.k === w))
    .forEach((x) => { if (left > 0 && x.v > x.f) { x.f++; left--; } });
  return Object.fromEntries(r.map((x) => [x.k, x.f])) as Record<CharKey, number>;
}

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let j = b.length - 1; j > 0; j--) {
    const r = Math.floor(Math.random() * (j + 1));
    [b[j], b[r]] = [b[r], b[j]];
  }
  return b;
}

const card = "rounded-2xl border border-parchment-200 dark:border-night-700 bg-white dark:bg-night-900 shadow-sm";
const primaryBtn =
  "inline-flex items-center justify-center rounded-xl font-semibold px-6 py-3 bg-azure-600 dark:bg-night-600 text-white hover:bg-azure-700 dark:hover:bg-night-700 shadow-sm hover:shadow-md active:scale-[0.98] transition-all";
const secondaryBtn =
  "inline-flex items-center justify-center rounded-xl font-semibold px-6 py-3 border-2 border-azure-400 dark:border-night-400 text-azure-700 dark:text-night-300 hover:bg-azure-50 dark:hover:bg-night-800/50 transition-all";

export function PersonalityQuiz() {
  const [step, setStep] = useState<"start" | "ask" | "result">("start");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<CharKey[]>([]);
  const [order, setOrder] = useState<CharKey[][]>([]);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (step !== "start") headRef.current?.focus({ preventScroll: true }); }, [step, i]);

  const begin = () => { setAnswers([]); setI(0); setOrder(QUESTIONS.map(() => shuffle(KEYS))); setStep("ask"); };

  const pick = (k: CharKey) => {
    if (busy) return;
    setBusy(true);
    const next = [...answers]; next[i] = k; setAnswers(next);
    setTimeout(() => {
      setBusy(false);
      if (i + 1 < QUESTIONS.length) setI(i + 1);
      else {
        setStep("result");
        document.getElementById("test")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 250);
  };

  if (step === "start") {
    return (
      <div className={`${card} p-6 sm:p-10`}>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-myth-700 dark:text-night-300 mb-3">
          ¿Quién eres tú? ¿Odiseo o Mareticles?
        </h2>
        <p className="text-parchment-700 dark:text-night-300 text-lg mb-8">
          …o quizá Telémaco. Responde a 8 preguntas y descubre qué personaje del gran viaje de regreso a Ítaca llevas dentro.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {KEYS.map((k) => (
            <div key={k} className="flex sm:flex-col items-center gap-3 sm:gap-2 rounded-xl bg-parchment-50 dark:bg-night-800 p-4 sm:text-center">
              <span className="text-3xl w-12 h-12 flex items-center justify-center rounded-xl bg-parchment-100 dark:bg-night-900" aria-hidden="true">{CHARS[k].emoji}</span>
              <div>
                <p className={`font-display text-lg font-bold ${CHARS[k].color}`}>{CHARS[k].name}</p>
                <p className="text-sm text-parchment-700 dark:text-night-400">{CHARS[k].role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={begin} className={primaryBtn}>Empezar el test →</button>
          <span className="text-sm text-parchment-700 dark:text-night-400">8 preguntas · unos 2 minutos</span>
        </div>
      </div>
    );
  }

  if (step === "ask") {
    const q = QUESTIONS[i];
    return (
      <div className={`${card} p-6 sm:p-10`}>
        <div className="flex items-center justify-between text-sm font-semibold text-parchment-700 dark:text-night-400">
          <span>Pregunta {i + 1} de {QUESTIONS.length}</span>
          <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} className="min-h-11 px-1 disabled:opacity-30">← Anterior</button>
        </div>
        <div className="h-2.5 rounded-full bg-myth-100 dark:bg-night-800 overflow-hidden mt-1 mb-6">
          <div className="h-full rounded-full bg-myth-400 dark:bg-night-500 transition-all duration-300" style={{ width: `${(i / QUESTIONS.length) * 100}%` }} />
        </div>
        <h3 ref={headRef} tabIndex={-1} className="font-display text-2xl sm:text-3xl font-bold text-myth-700 dark:text-night-200 mb-6 outline-none">{q.q}</h3>
        <div className="grid gap-3">
          {(order[i] ?? KEYS).map((k, j) => {
            const sel = answers[i] === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => pick(k)}
                className={`flex items-center gap-4 text-left w-full min-h-16 px-4 py-3 rounded-xl border-2 transition-all
                  ${sel ? "border-myth-400 bg-myth-50 dark:border-night-500 dark:bg-night-800" : "border-parchment-200 dark:border-night-700 bg-parchment-50 dark:bg-night-900 hover:border-myth-300 dark:hover:border-night-500"}`}
              >
                <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-display font-bold
                  ${sel ? "bg-myth-400 text-white dark:bg-night-500" : "bg-myth-100 text-myth-700 dark:bg-night-800 dark:text-night-300"}`}>{"ABC"[j]}</span>
                <span className="text-parchment-900 dark:text-night-100">{q.a[k]}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const { winner, counts } = quizWinner(answers.slice(0, QUESTIONS.length));
  const p = percents(counts, QUESTIONS.length, winner);
  const c = CHARS[winner];
  const ranked = [...KEYS].sort((a, b) => p[b] - p[a] || Number(b === winner) - Number(a === winner));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`¡He hecho el test «¿Quién eres tú?» de La Odisea y me ha salido ${c.name}! ¿Y a ti quién te sale? miguel-turullols.vercel.app/personajes#test`);
      setCopied("¡Copiado!");
    } catch {
      setCopied("No se ha podido copiar");
    }
    setTimeout(() => setCopied(null), 2200);
  };

  return (
    <div className={`${card} p-6 sm:p-10`}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
        <span className={`text-5xl w-24 h-24 flex items-center justify-center rounded-3xl border-4 ${c.ring} bg-parchment-50 dark:bg-night-800 shrink-0`} aria-hidden="true">{c.emoji}</span>
        <div>
          <p className="text-sm font-semibold text-parchment-700 dark:text-night-400">Tu personaje es…</p>
          <h3 ref={headRef} tabIndex={-1} className={`font-display text-4xl sm:text-5xl font-bold outline-none ${c.color}`}>¡Eres {c.name}!</h3>
          <p className="font-display text-xl text-myth-700 dark:text-night-200 mt-1">{c.lema}</p>
        </div>
      </div>
      <p className="text-lg leading-relaxed text-parchment-800 dark:text-night-200 mb-5">{c.text}</p>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {c.strengths.map((s) => (
          <span key={s} className="text-sm px-3 py-1 rounded-full font-semibold bg-myth-100 text-myth-700 dark:bg-night-700 dark:text-night-300">{s}</span>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl bg-parchment-50 dark:bg-night-800 p-4">
          <h4 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-1">Ojo con…</h4>
          <p className="text-parchment-800 dark:text-night-300">{c.ojo}</p>
        </div>
        <div className="rounded-xl bg-parchment-50 dark:bg-night-800 p-4">
          <h4 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-1">Tu momento en el libro</h4>
          <p className="text-parchment-800 dark:text-night-300">{c.moment}</p>
        </div>
      </div>
      <h4 className="font-display text-lg font-bold text-myth-700 dark:text-night-200 mb-2">Tu mezcla de personajes</h4>
      <div className="grid gap-2 mb-8">
        {ranked.map((k) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 text-sm font-semibold text-parchment-800 dark:text-night-200">
            <span>{CHARS[k].name}</span>
            <div className="h-3.5 rounded-full bg-myth-100 dark:bg-night-800 overflow-hidden">
              <div className={`h-full rounded-full ${CHARS[k].bar}`} style={{ width: `${p[k]}%` }} />
            </div>
            <span className="text-right tabular-nums whitespace-nowrap">{p[k]} %</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={begin} className={primaryBtn}>Repetir el test</button>
        <button type="button" onClick={copy} className={secondaryBtn}>{copied ?? "Copiar mi resultado"}</button>
        <Link href="/libros" className={secondaryBtn}>Conoce el libro</Link>
      </div>
    </div>
  );
}
