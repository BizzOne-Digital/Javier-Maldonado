"use client";

import { useHomeCopy } from "@/lib/home-copy";

// Labelled map: every city shows a visible name (no unlabeled dots).
const points = [
  { label: "Etobicoke", cx: 215, cy: 95 },
  { label: "Mississauga", cx: 150, cy: 165 },
  { label: "Brampton", cx: 150, cy: 85 },
  { label: "Milton", cx: 75, cy: 120 },
  { label: "Oakville", cx: 100, cy: 215 },
];

export function AreasMap() {
  const c = useHomeCopy().areas;
  return (
    <section className="bg-midnight py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold leading-tight text-white md:text-4xl">
          {c.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/90 md:text-lg">
          {c.subtitle}
        </p>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <svg
            viewBox="0 0 300 260"
            role="img"
            aria-label={c.mapLabel}
            className="mx-auto w-full max-w-md rounded-2xl border border-copper/30 bg-white/5"
          >
            <path
              d="M20 235 Q60 200 110 215 T290 150 L290 250 L20 250 Z"
              fill="rgba(204,167,89,0.15)"
            />
            {points.map((p) => (
              <g key={p.label}>
                <circle cx={p.cx} cy={p.cy} r="6" fill="#CCA759" />
                <text
                  x={p.cx}
                  y={p.cy - 12}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                >
                  {p.label}
                </text>
              </g>
            ))}
          </svg>

          <div className="space-y-6">
            {c.groups.map((g) => (
              <div key={g.region}>
                <h3 className="font-label text-sm font-bold uppercase tracking-[0.2em] text-copper">
                  {g.region}
                </h3>
                <ul className="mt-2 space-y-3">
                  {g.cities.map((city) => (
                    <li
                      key={city.name}
                      className="rounded-xl border border-white/20 bg-white/5 p-4"
                    >
                      <p className="font-display text-xl font-bold text-white">{city.name}</p>
                      <p className="mt-1 text-base text-white/90">{city.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="rounded-xl bg-copper/20 p-4 text-base text-white">{c.ltt}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
