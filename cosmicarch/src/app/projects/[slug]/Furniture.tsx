import type { PlanRoom } from "./FloorPlan";

const INK = "#b9ab9d";

/** Furniture and site features for one room, picked from the room name. */
export function Furniture({ room: r }: { room: PlanRoom }) {
  const n = r.name.toLowerCase();
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  const R = (x: number, y: number, w: number, h: number, rx = 2) => <rect x={x} y={y} width={w} height={h} rx={rx} />;
  const C = (x: number, y: number, rad: number) => <circle cx={x} cy={y} r={rad} />;
  const L = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} />;
  const table = (x: number, y: number, w: number, h: number) => (
    <g>
      {R(x - w / 2, y - h / 2, w, h)}
      {[-0.3, 0, 0.3].map((k) => (<g key={k}>{C(x + k * w, y - h / 2 - 8, 5)}{C(x + k * w, y + h / 2 + 8, 5)}</g>))}
    </g>
  );
  const columns = [0.08, 0.36, 0.64, 0.92].map((k) => (
    <g key={k}>{R(r.x + k * r.w - 3, r.y + 8, 6, 6, 0)}{R(r.x + k * r.w - 3, r.y + r.h - 14, 6, 6, 0)}</g>
  ));

  let art = null;
  if (/pool|pond/.test(n)) {
    art = (
      <g>
        <rect x={r.x + r.w * 0.2} y={r.y + r.h * 0.2} width={r.w * 0.6} height={r.h * 0.6} fill="#3f6664" />
        {[0.38, 0.5, 0.62].map((k) => <path key={k} d={`M${r.x + r.w * 0.3} ${r.y + r.h * k}q12 -6 24 0t24 0t24 0`} />)}
      </g>
    );
  } else if (/bath|toilet/.test(n)) {
    art = <g>{R(r.x + r.w - 32, r.y + 10, 22, 14)}{C(r.x + r.w - 21, r.y + 36, 9)}{C(r.x + 24, r.y + r.h - 24, 10)}</g>;
  } else if (/bed|suite|guest/.test(n)) {
    const w = Math.min(r.w * 0.45, 80), h = Math.min(r.h * 0.6, 74), x = r.x + r.w - w - 16, y = r.y + 14;
    art = <g>{R(x, y, w, h)}{R(x + 6, y + 6, w / 2 - 9, 16)}{R(x + w / 2 + 3, y + 6, w / 2 - 9, 16)}{L(x, y + h * 0.45, x + w, y + h * 0.45)}</g>;
  } else if (/living|lounge|lobby/.test(n)) {
    art = <g><path d={`M${r.x + 16} ${cy - 20}v${r.h / 2}h${r.w * 0.4}v-20h-${r.w * 0.4 - 20}v-${r.h / 2 - 20}z`} />{R(r.x + 48, cy - 4, 46, 26)}{/dining/.test(n) && table(r.x + r.w * 0.72, cy, Math.min(r.w * 0.3, 90), 30)}</g>;
  } else if (/kitchen/.test(n)) {
    art = <g><path d={`M${r.x + 8} ${r.y + r.h - 10}V${r.y + 8}H${r.x + r.w - 8}V${r.y + r.h - 10}h-18V${r.y + 26}H${r.x + 26}V${r.y + r.h - 10}z`} />{C(r.x + r.w - 17, cy - 8, 5)}{C(r.x + r.w - 17, cy + 8, 5)}{R(cx - 14, r.y + 11, 28, 12)}</g>;
  } else if (/dining|restaurant|caf|tea|commons/.test(n)) {
    art = <g>{table(cx, r.y + r.h * 0.73, Math.min(r.w * 0.55, 130), 20)}{r.w > 180 && table(r.x + r.w * 0.68, r.y + r.h * 0.28, 70, 18)}</g>;
  } else if (/studio|lab|office|leadership|study/.test(n)) {
    const count = Math.max(1, Math.floor((r.w - 50) / 70));
    art = <g>{Array.from({ length: count }, (_, i) => (<g key={i}>{R(r.x + 34 + i * 70, r.y + r.h - 46, 48, 18)}{C(r.x + 58 + i * 70, r.y + r.h - 16, 7)}</g>))}</g>;
  } else if (/meeting/.test(n)) {
    art = table(cx, r.y + r.h * 0.68, r.w * 0.55, 30);
  } else if (/library|reading/.test(n)) {
    art = <g>{[0, 1, 2].map((i) => (<g key={i}>{R(r.x + r.w - 22, r.y + 10 + i * (r.h / 3), 14, r.h / 3 - 18, 0)}{L(r.x + r.w - 22, r.y + 22 + i * (r.h / 3), r.x + r.w - 8, r.y + 22 + i * (r.h / 3))}</g>))}{table(cx - 14, r.y + r.h * 0.7, r.w * 0.4, 24)}</g>;
  } else if (/stair/.test(n)) {
    art = <g>{Array.from({ length: 9 }, (_, i) => <g key={i}>{L(r.x + 60 + i * 14, r.y + 24, r.x + 60 + i * 14, r.y + 74)}</g>)}{R(r.x + 60, r.y + 24, 112, 50, 0)}</g>;
  } else if (/car porch/.test(n)) {
    art = <g>{R(cx - 34, r.y + 16, 68, r.h - 32, 16)}{R(cx - 26, r.y + 40, 52, r.h - 84, 6)}</g>;
  } else if (/balcony/.test(n)) {
    art = <g>{[0.2, 0.75].map((k) => (<g key={k}>{C(r.x + r.w * k, cy, 14)}{R(r.x + r.w * k - 44, cy - 10, 20, 20, 5)}{R(r.x + r.w * k + 24, cy - 10, 20, 20, 5)}</g>))}</g>;
  } else if (/street|bench/.test(n)) {
    art = <g>{[0.18, 0.36, 0.68, 0.86].map((k) => <g key={k}>{R(r.x + r.w * k - 34, cy - 6, 68, 12)}</g>)}</g>;
  } else if (/practice|performance/.test(n)) {
    art = <g>{columns}{C(cx, cy, Math.min(r.w, r.h) * 0.32)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{L(r.x + r.w - 90 + i * 9, r.y + 20, r.x + r.w - 90 + i * 9, r.y + 52)}</g>)}</g>;
  } else if (/foyer/.test(n)) {
    art = <g>{Array.from({ length: 10 }, (_, i) => <g key={i}>{L(r.x + r.w - 16, r.y + 30 + i * 11, r.x + r.w - 4, r.y + 30 + i * 11)}</g>)}{L(r.x + r.w - 10, r.y + 26, r.x + r.w - 10, r.y + 134)}</g>;
  } else if (/reception/.test(n)) {
    art = <g>{R(cx - 34, cy - 6, 68, 18)}{C(cx, cy + 28, 7)}</g>;
  } else if (/pooja/.test(n)) {
    art = <g>{R(cx - 18, r.y + 14, 36, 16)}{C(cx, r.y + 44, 4)}</g>;
  } else if (/verandah|poomukham/.test(n)) {
    art = <g>{columns}</g>;
  }

  return <g fill="none" stroke={INK} strokeWidth="1.2">{art}</g>;
}
