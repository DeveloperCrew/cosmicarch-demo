import type { CSSProperties } from "react";
import type { Row } from "@/data/projects";
import s from "./page.module.css";
import { Furniture } from "./Furniture";

const BG = "#2d2420", LINE = "#f3eee7", SOFT = "#8f8277", COURT = "#3b312b";
const X = 40, Y = 40, W = 720;
const st = (i: number) => ({ "--i": i }) as CSSProperties;

export interface PlanRoom {
  n: number; name: string; area: number; x: number; y: number; w: number; h: number;
  kind?: "court" | "terrace"; ri: number; ci: number;
}

export function planRooms(rows: Row[]): PlanRoom[] {
  const out: PlanRoom[] = [];
  let y = Y, n = 0;
  rows.forEach(([h, cells], ri) => {
    let x = X;
    cells.forEach(([w, name, area, kind], ci) => { out.push({ n: ++n, name, area, x, y, w, h, kind, ri, ci }); x += w; });
    y += h;
  });
  return out;
}

/** Draws the plan from the rows in data/projects.ts: walls, doors, windows, courtyard and markers. */
export function FloorPlan({ rows, label }: { rows: Row[]; label: string }) {
  const rooms = planRooms(rows);
  const last = rows.length - 1;
  const H = rows.reduce((a, r) => a + r[0], 0);
  const B = Y + H;
  const gaps: number[][] = [], wins: number[][] = [], swings: string[] = [];

  rooms.forEach((r) => {
    if (r.kind) return; // open spaces have no walls, doors or windows
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2, ww = Math.min(r.w * 0.5, 90), wh = Math.min(r.h * 0.4, 70);
    if (r.ri < last) {
      const g = r.x + r.w * 0.4, b = r.y + r.h;
      gaps.push([g - 15, b, g + 15, b]); swings.push(`M${g - 15} ${b}V${b - 30}A30 30 0 0 1 ${g + 15} ${b}`);
    } else if (r.ci > 0) {
      const g = r.x + r.w * 0.6;
      gaps.push([g - 15, r.y, g + 15, r.y]); swings.push(`M${g - 15} ${r.y}V${r.y + 30}A30 30 0 0 0 ${g + 15} ${r.y}`);
    } else {
      const g = r.x + r.w * 0.5; // front door
      gaps.push([g - 18, B, g + 18, B]); swings.push(`M${g - 18} ${B}V${B - 36}A36 36 0 0 1 ${g + 18} ${B}`);
    }
    if (r.ri === 0) wins.push([cx - ww / 2, Y, cx + ww / 2, Y]);
    if (r.ri === last && r.ci > 0) wins.push([cx - ww / 2, B, cx + ww / 2, B]);
    if (r.ci === 0) wins.push([X, cy - wh / 2, X, cy + wh / 2]);
    if (r.x + r.w === X + W) wins.push([X + W, cy - wh / 2, X + W, cy + wh / 2]);
  });

  const L = (a: number[], i: number) => <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} />;

  return (
    <svg viewBox="0 0 800 500" className={s.svg} role="img" aria-label={label}>
      <defs>
        <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#5a4d44" strokeWidth="1.5" />
        </pattern>
      </defs>
      {rooms.filter((r) => r.kind).map((r) => (
        <g key={r.n} className={s.fade}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={r.kind === "court" ? COURT : "url(#hatch)"} stroke={LINE} strokeWidth="1.5" strokeDasharray={r.kind === "terrace" ? "6 4" : undefined} />
          {r.kind === "court" && !/pool|pond/i.test(r.name) && (
            <g stroke={LINE} strokeWidth="1.2">
              <circle cx={r.x + r.w / 2} cy={r.y + r.h / 2} r={Math.min(r.w, r.h) * 0.3} fill="#7f8a6e" fillOpacity=".55" />
              <circle cx={r.x + r.w / 2} cy={r.y + r.h / 2} r={Math.min(r.w, r.h) * 0.18} fill="#7f8a6e" fillOpacity=".8" />
              <circle cx={r.x + r.w / 2} cy={r.y + r.h / 2} r="4" fill={LINE} />
            </g>
          )}
        </g>
      ))}
      {rooms.filter((r) => !r.kind).map((r, i) => (
        <rect key={r.n} x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke={LINE} strokeWidth="5" className={s.draw} pathLength={1} style={st(i)} />
      ))}
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={LINE} strokeWidth="9" className={s.draw} pathLength={1} />
      <g stroke={BG} strokeWidth="12" className={s.fade}>{[...wins, ...gaps].map(L)}</g>
      <g stroke={LINE} strokeWidth="2" className={s.fade}>{wins.map(L)}</g>
      <g fill="none" stroke={LINE} strokeWidth="1.2" className={s.fade}>{swings.map((d, i) => <path key={i} d={d} />)}</g>
      <g className={s.fade}>{rooms.map((r) => <Furniture key={r.n} room={r} />)}</g>
      {rooms.map((r) => {
        const x = r.x + 22, y = r.y + 22; // top-left corner, clear of the furniture
        return (
          <g key={r.n} className={s.mk} style={st(r.n)}>
            <circle cx={x} cy={y} r="14" /><text x={x} y={y} textAnchor="middle" dominantBaseline="central">{r.n}</text>
          </g>
        );
      })}
      <g stroke={SOFT} strokeWidth="1" className={s.fade}><line x1={X} y1="22" x2={X + W} y2="22" /><line x1={X} y1="16" x2={X} y2="28" /><line x1={X + W} y1="16" x2={X + W} y2="28" /></g>
      <g fill={SOFT} textAnchor="middle" className={`${s.cap} ${s.fade}`}><text x="400" y="14">24.0 m</text><text x={X} y={B + 28} textAnchor="start">0 — 5 m</text></g>
      <g transform={`translate(730 ${B + 30})`} stroke={LINE} fill={LINE} className={s.fade}><path d="M0 -22 L7 0 L0 -5 L-7 0 Z" /></g>
    </svg>
  );
}
