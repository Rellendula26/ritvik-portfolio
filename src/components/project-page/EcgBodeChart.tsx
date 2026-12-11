"use client";

import { useState } from "react";

/**
 * Only the tabulated points.
 * Calculated: project diary, PCB values, ideal op-amps.
 * Measured: Lab 9 report, breadboard, full circuit. Not the PCB.
 */
const CALCULATED = [
  { hz: 0.5, db: 57.6, note: "Calculated, PCB values. 57.6 dB at 0.5 Hz. Diary table, ideal op-amps." },
  { hz: 10, db: 60.7, note: "Calculated peak. 60.7 dB, about 1,086×, at 10 Hz. Not a scope reading." },
  { hz: 100, db: 59.3, note: "Calculated. 59.3 dB at 100 Hz. The diary's 2 mVpp example is this model, about 1.85 Vpp out." },
  { hz: 160, db: 57.7, note: "Calculated. 57.7 dB at 160 Hz, the low-pass corner in the model." },
  { hz: 1000, db: 44.7, note: "Calculated. 44.7 dB at 1 kHz, the top of the diary's Bode table." },
] as const;

const MEASURED = [
  { hz: 0.5, db: 58.13, note: "Breadboard, about 0.5 Hz. 2.0921 mVpp in, 1.6862 Vpp out, 58.13 dB. Lab 9 report." },
  { hz: 20, db: 60.65, note: "Breadboard passband, about 20 Hz. 2.1505 mVpp in, 2.3180 Vpp out, 1,078 V/V, 60.65 dB." },
  { hz: 100, db: 59.5, note: "Breadboard, about 100 Hz. 2.1255 mVpp in, 2.0063 Vpp out, 59.50 dB. Not the passband peak." },
  { hz: 160, db: 57.59, note: "Breadboard, about 160 Hz. 2.1255 mVpp in, 1.6109 Vpp out, 57.59 dB. The report places the upper corner here." },
] as const;

function xOf(hz: number) {
  const min = Math.log10(0.4);
  const max = Math.log10(1500);
  return 56 + ((Math.log10(hz) - min) / (max - min)) * 540;
}

function yOf(db: number) {
  const min = 40;
  const max = 64;
  return 16 + ((max - db) / (max - min)) * 200;
}

export default function EcgBodeChart() {
  const [selected, setSelected] = useState<string>(MEASURED[1].note);

  return (
    <figure className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white">
      <figcaption className="border-b border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-700">
        Calculated points use the PCB values. Measured points are the breadboard in the Lab 9 report. Nothing on this plot was taken from the fabricated board.
      </figcaption>
      <div className="overflow-x-auto p-4">
        <svg viewBox="0 0 640 280" role="img" aria-label="Calculated PCB gain and measured breadboard gain at the tabulated frequencies." className="h-auto w-full min-w-[36rem]">
          {[45, 50, 55, 60].map((db) => (
            <g key={db}>
              <line x1="56" x2="600" y1={yOf(db)} y2={yOf(db)} stroke="#e7e5e4" />
              <text x="48" y={yOf(db) + 4} textAnchor="end" fontSize="11" fill="#57534e">
                {db}
              </text>
            </g>
          ))}
          {[0.5, 10, 100, 1000].map((hz) => (
            <text key={hz} x={xOf(hz)} y="246" textAnchor="middle" fontSize="11" fill="#57534e">
              {hz < 1 ? hz : hz >= 1000 ? "1k" : hz}
            </text>
          ))}
          <text x="328" y="268" textAnchor="middle" fontSize="11" fill="#78716c">
            Hz
          </text>
          <text x="16" y="120" textAnchor="middle" fontSize="11" fill="#78716c" transform="rotate(-90 16 120)">
            dB
          </text>
          {CALCULATED.map((point) => (
            <circle
              key={`c-${point.hz}`}
              cx={xOf(point.hz)}
              cy={yOf(point.db)}
              r={selected === point.note ? 7 : 5}
              fill="#fff"
              stroke="#c2410c"
              strokeWidth="2"
              className="cursor-pointer"
              onClick={() => setSelected(point.note)}
            >
              <title>{point.note}</title>
            </circle>
          ))}
          {MEASURED.map((point) => (
            <circle
              key={`m-${point.hz}`}
              cx={xOf(point.hz)}
              cy={yOf(point.db)}
              r={selected === point.note ? 7 : 5}
              fill="#1d6b5a"
              className="cursor-pointer"
              onClick={() => setSelected(point.note)}
            >
              <title>{point.note}</title>
            </circle>
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap gap-4 border-t border-zinc-200 px-4 py-3 text-xs text-zinc-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-orange-700 bg-white" />
          Calculated, PCB values
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1d6b5a]" />
          Measured, breadboard
        </span>
      </div>
      <p className="border-t border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-800">{selected}</p>
    </figure>
  );
}
