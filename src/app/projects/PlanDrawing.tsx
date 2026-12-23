import type { CSSProperties, ReactNode } from "react";
import styles from "./PlanDrawing.module.css";

/**
 * Casa Alba floor plan, drawn in screen-like units (viewBox 543 92 647 440).
 *
 * Timing is expressed in "draw" units: the section sets --draw from 0 to 5
 * while scrolling, so step k runs from k to k + 1. Each element gets
 *   --a  when it starts   --d  how long it takes
 * and the CSS turns that into a stroke-dashoffset (lines) or opacity (text).
 */
const t = (a: number, d: number): CSSProperties =>
  ({ "--a": a, "--d": d }) as CSSProperties;

type Seg = [x1: number, y1: number, x2: number, y2: number, a: number, d: number];

/* Step 1: walls (centre lines) */
const outerWalls: Seg[] = [
  [608, 155, 741, 155, 0.05, 0.2],
  [783, 155, 991, 155, 0.2, 0.3],
  [1033, 155, 1117, 155, 0.45, 0.12],
  [1113, 151, 1113, 253, 0.5, 0.12],
  [1113, 295, 1113, 472, 0.6, 0.2],
  [1117, 468, 900, 468, 0.78, 0.18],
  [850, 468, 608, 468, 0.8, 0.2],
  [612, 472, 612, 352, 0.86, 0.1],
  [612, 310, 612, 151, 0.9, 0.1],
];

const innerWalls: Seg[] = [
  [787, 155, 787, 193, 0.3, 0.12],
  [937, 155, 937, 193, 0.34, 0.12],
  [787, 380, 787, 468, 0.55, 0.15],
  [937, 380, 937, 468, 0.6, 0.15],
  [612, 318, 738, 318, 0.65, 0.2],
  [937, 267, 989, 267, 0.62, 0.1],
  [1031, 267, 1113, 267, 0.7, 0.14],
  [937, 354, 989, 354, 0.66, 0.1],
  [1025, 354, 1113, 354, 0.74, 0.14],
];

const posts: [number, number][] = [
  [787, 242],
  [937, 242],
  [787, 380],
  [937, 380],
];

/* Step 2: windows, courtyard glazing and doors */
const windows: Seg[] = [
  [741, 155, 783, 155, 1.0, 0.25],
  [991, 155, 1033, 155, 1.08, 0.25],
  [612, 310, 612, 352, 1.12, 0.25],
  [1113, 253, 1113, 295, 1.16, 0.25],
];

const glazing: Seg[] = [
  [787, 242, 937, 242, 1.25, 0.25],
  [937, 380, 787, 380, 1.3, 0.25],
  [787, 380, 787, 242, 1.35, 0.25],
  [937, 242, 937, 380, 1.4, 0.25],
];

const doors = [
  { a: 1.45, leaf: [738, 318, 738, 361], arc: "M738 361 A43 43 0 0 0 781 318" },
  { a: 1.55, leaf: [989, 267, 989, 310], arc: "M989 310 A42 42 0 0 0 1031 267" },
  { a: 1.62, leaf: [989, 354, 989, 390], arc: "M989 390 A36 36 0 0 0 1025 354" },
  { a: 1.7, leaf: [850, 468, 850, 418], arc: "M850 418 A50 50 0 0 1 900 468" },
] as const;

/* Step 4: furniture */
type Shape =
  | { k: "rect"; x: number; y: number; w: number; h: number; r?: number }
  | { k: "circle"; cx: number; cy: number; r: number }
  | { k: "line"; x1: number; y1: number; x2: number; y2: number; soft?: boolean }
  | { k: "path"; d: string };

const rect = (x: number, y: number, w: number, h: number, r = 0): Shape => ({
  k: "rect", x, y, w, h, r,
});
const circle = (cx: number, cy: number, r: number): Shape => ({
  k: "circle", cx, cy, r,
});
const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  soft = false,
): Shape => ({ k: "line", x1, y1, x2, y2, soft });

/** Scalloped outline for the olive tree canopy. */
function canopy(cx: number, cy: number, radius: number, bumps: number): string {
  const points = Array.from({ length: bumps }, (_, i) => {
    const angle = (i / bumps) * Math.PI * 2;
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
  });
  const chord = 2 * radius * Math.sin(Math.PI / bumps);
  const r = (chord / 2) * 1.05;
  return (
    `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)} ` +
    points
      .slice(1)
      .concat([points[0]])
      .map(([x, y]) => `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ")
  );
}

const furniture: { a: number; shapes: Shape[] }[] = [
  {
    a: 3.05, // living: sofa, table, armchairs
    shapes: [
      rect(637, 166, 112, 33),
      line(637, 173, 749, 173),
      line(674, 173, 674, 199),
      line(712, 173, 712, 199),
      rect(643, 209, 100, 37),
      rect(671, 215, 44, 22),
      rect(643, 275, 28, 29),
      line(643, 282, 671, 282),
      rect(715, 275, 28, 29),
      line(715, 282, 743, 282),
    ],
  },
  {
    a: 3.2, // dining
    shapes: [
      rect(827, 177, 70, 27),
      rect(832, 168, 13, 6),
      rect(852, 168, 13, 6),
      rect(878, 168, 13, 6),
      rect(832, 207, 13, 6),
      rect(852, 207, 13, 6),
      rect(878, 207, 13, 6),
    ],
  },
  {
    a: 3.35, // kitchen
    shapes: [
      rect(949, 160, 150, 25),
      rect(981, 164, 14, 15),
      rect(997, 164, 14, 15),
      circle(1049, 167, 4),
      circle(1065, 167, 4),
      circle(1049, 178, 4),
      circle(1065, 178, 4),
      rect(975, 211, 88, 26),
      circle(990, 247, 6),
      circle(1018, 247, 6),
      circle(1046, 247, 6),
    ],
  },
  {
    a: 3.5, // courtyard: tiles and tree
    shapes: [
      ...[812, 837, 862, 887, 912].map((x) => line(x, 244, x, 378, true)),
      ...[267, 292, 317, 342, 367].map((y) => line(789, y, 935, y, true)),
      { k: "path", d: canopy(861, 311, 34, 11) },
      circle(861, 311, 19),
      circle(861, 311, 6),
    ],
  },
  {
    a: 3.62, // right bedroom
    shapes: [
      rect(1044, 281, 62, 53),
      rect(1092, 285, 10, 20),
      rect(1092, 310, 10, 20),
      line(1062, 281, 1062, 334),
    ],
  },
  {
    a: 3.72, // bath
    shapes: [
      rect(1068, 375, 34, 76, 6),
      rect(1073, 380, 24, 66, 5),
      rect(949, 434, 50, 24),
      circle(974, 446, 6),
      rect(1019, 442, 20, 8),
      circle(1030, 457, 8),
    ],
  },
  {
    a: 3.82, // left bedroom + wardrobe
    shapes: [
      rect(637, 356, 75, 93),
      rect(642, 360, 30, 16),
      rect(676, 360, 30, 16),
      rect(618, 358, 16, 16),
      rect(714, 358, 18, 16),
      rect(757, 386, 28, 77),
      line(757, 386, 785, 463),
      line(785, 386, 757, 463),
    ],
  },
  {
    a: 3.9, // entry
    shapes: [rect(795, 392, 10, 64), rect(857, 443, 36, 18)],
  },
];

const rooms = [
  { x: 693, y: 255, name: "Living", area: "34 m²", a: 3.0 },
  { x: 1025, y: 197, name: "Kitchen", area: "28 m²", a: 3.0 },
  { x: 991, y: 328, name: "Bedroom", area: "14 m²", a: 3.05 },
  { x: 861, y: 360, name: "Courtyard", area: "42 m²", a: 3.05 },
  { x: 674, y: 415, name: "Bedroom", area: "16 m²", a: 3.1 },
  { x: 827, y: 417, name: "Entry", area: "9 m²", a: 3.1 },
  { x: 981, y: 415, name: "Bath", area: "7 m²", a: 3.1 },
] as const;

const markers = [
  { x: 1093, y: 192, n: "1", a: 4.0 },
  { x: 937, y: 311, n: "2", a: 4.2 },
  { x: 892, y: 280, n: "3", a: 4.4 },
] as const;

const gridColumns = [
  { x: 612, label: "A" },
  { x: 787, label: "B" },
  { x: 937, label: "C" },
  { x: 1112, label: "D" },
];
const gridRows = [
  { y: 155, label: "1" },
  { y: 318, label: "2" },
  { y: 467, label: "3" },
];

function Tick({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <line
      className={`${styles.fade} ${styles.dim}`}
      x1={x - 4}
      y1={y + 4}
      x2={x + 4}
      y2={y - 4}
      style={t(a, 0.1)}
    />
  );
}

function Shapes({ a, shapes }: { a: number; shapes: Shape[] }): ReactNode {
  return shapes.map((s, i) => {
    const props = {
      className: s.k === "line" && s.soft ? `${styles.thin} ${styles.soft}` : styles.thin,
      pathLength: 1,
      style: t(a + i * 0.012, 0.22),
    };
    switch (s.k) {
      case "rect":
        return <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} {...props} />;
      case "circle":
        return <circle key={i} cx={s.cx} cy={s.cy} r={s.r} {...props} />;
      case "line":
        return <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} {...props} />;
      case "path":
        return <path key={i} d={s.d} {...props} />;
    }
  });
}

export function PlanDrawing({ label }: { label: string }) {
  return (
    <svg
      className={styles.svg}
      viewBox="543 92 647 440"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Grid axes */}
      <g>
        {gridColumns.map((c, i) => (
          <g key={c.label} className={styles.fade} style={t(i * 0.06, 0.2)}>
            <line className={styles.axis} x1={c.x} y1={113} x2={c.x} y2={468} />
            <circle className={styles.bubble} cx={c.x} cy={106} r={7} />
            <text className={styles.bubbleText} x={c.x} y={108.5}>
              {c.label}
            </text>
          </g>
        ))}
        {gridRows.map((r, i) => (
          <g key={r.label} className={styles.fade} style={t(0.1 + i * 0.06, 0.2)}>
            <line className={styles.axis} x1={570} y1={r.y} x2={608} y2={r.y} />
            <circle className={styles.bubble} cx={563} cy={r.y} r={7} />
            <text className={styles.bubbleText} x={563} y={r.y + 2.5}>
              {r.label}
            </text>
          </g>
        ))}
      </g>

      {/* 1. Walls */}
      <g>
        {outerWalls.map(([x1, y1, x2, y2, a, d]) => (
          <line
            key={`${x1}-${y1}-${x2}-${y2}`}
            className={`${styles.draw} ${styles.outer}`}
            pathLength={1}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            style={t(a, d)}
          />
        ))}
        {innerWalls.map(([x1, y1, x2, y2, a, d]) => (
          <line
            key={`${x1}-${y1}-${x2}-${y2}`}
            className={`${styles.draw} ${styles.inner}`}
            pathLength={1}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            style={t(a, d)}
          />
        ))}
        {posts.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            className={`${styles.fade} ${styles.post}`}
            x={x - 4}
            y={y - 4}
            width={8}
            height={8}
            style={t(0.82, 0.12)}
          />
        ))}
      </g>

      {/* 2. Openings */}
      <g>
        {[
          ...windows.map((seg) => ({ seg, offsets: [-2.5, 0, 2.5] })),
          ...glazing.map((seg) => ({ seg, offsets: [-2, 2] })),
        ].flatMap(({ seg: [x1, y1, x2, y2, a, d], offsets }) =>
          offsets.map((o) => {
            const horizontal = y1 === y2;
            return (
              <line
                key={`${x1}-${y1}-${x2}-${y2}-${o}`}
                className={`${styles.draw} ${styles.glass}`}
                pathLength={1}
                x1={horizontal ? x1 : x1 + o}
                y1={horizontal ? y1 + o : y1}
                x2={horizontal ? x2 : x2 + o}
                y2={horizontal ? y2 + o : y2}
                style={t(a, d)}
              />
            );
          }),
        )}
        {doors.map((door) => (
          <g key={door.arc}>
            <line
              className={`${styles.draw} ${styles.door}`}
              pathLength={1}
              x1={door.leaf[0]}
              y1={door.leaf[1]}
              x2={door.leaf[2]}
              y2={door.leaf[3]}
              style={t(door.a, 0.15)}
            />
            <path
              className={`${styles.draw} ${styles.door}`}
              pathLength={1}
              d={door.arc}
              style={t(door.a + 0.08, 0.28)}
            />
          </g>
        ))}
        <g className={styles.fade} style={t(1.6, 0.35)}>
          <text className={styles.caption} x={612} y={526}>
            Tulasi Courtyard House, ground floor plan, 1:100
          </text>
          <line className={styles.scale} x1={1037} y1={523} x2={1100} y2={523} />
          <line className={styles.scale} x1={1037} y1={519} x2={1037} y2={527} />
          <line className={styles.scale} x1={1068} y1={520} x2={1068} y2={526} />
          <line className={styles.scale} x1={1100} y1={519} x2={1100} y2={527} />
          <rect className={styles.post} x={1037} y={521.5} width={31} height={3} />
          <text className={styles.caption} x={1068} y={514} textAnchor="middle">
            2 m
          </text>
          <circle className={styles.compass} cx={1143} cy={517} r={10} />
          <path className={styles.post} d="M1143 509 L1147.5 524 L1143 520.5 L1138.5 524 Z" />
          <text className={styles.caption} x={1157} y={520}>
            N
          </text>
        </g>
      </g>

      {/* 3. Dimensions */}
      <g>
        {/* overall width */}
        <line className={`${styles.draw} ${styles.dim}`} pathLength={1} x1={612} y1={130} x2={1113} y2={130} style={t(2.0, 0.35)} />
        <line className={`${styles.fade} ${styles.ext}`} x1={612} y1={150} x2={612} y2={128} style={t(2.0, 0.2)} />
        <line className={`${styles.fade} ${styles.ext}`} x1={1113} y1={150} x2={1113} y2={128} style={t(2.0, 0.2)} />
        <Tick x={612} y={130} a={2.3} />
        <Tick x={1113} y={130} a={2.3} />
        <text className={styles.dimText} x={861} y={124} style={t(2.35, 0.15)}>16.00</text>

        {/* overall depth */}
        <line className={`${styles.draw} ${styles.dim}`} pathLength={1} x1={1143} y1={155} x2={1143} y2={468} style={t(2.15, 0.35)} />
        <line className={`${styles.fade} ${styles.ext}`} x1={1120} y1={155} x2={1145} y2={155} style={t(2.15, 0.2)} />
        <line className={`${styles.fade} ${styles.ext}`} x1={1120} y1={468} x2={1145} y2={468} style={t(2.15, 0.2)} />
        <Tick x={1143} y={155} a={2.45} />
        <Tick x={1143} y={468} a={2.45} />
        <text className={styles.dimText} x={1159} y={318} transform="rotate(90 1159 318)" style={t(2.5, 0.15)}>10.00</text>

        {/* courtyard width */}
        <line className={`${styles.draw} ${styles.dim}`} pathLength={1} x1={787} y1={231} x2={937} y2={231} style={t(2.4, 0.25)} />
        <Tick x={787} y={231} a={2.6} />
        <Tick x={937} y={231} a={2.6} />
        <text className={styles.dimText} x={862} y={227} style={t(2.65, 0.15)}>4.80</text>

        {/* bottom chain */}
        <line className={`${styles.draw} ${styles.dim}`} pathLength={1} x1={612} y1={492} x2={1113} y2={492} style={t(2.55, 0.35)} />
        {[612, 787, 937, 1113].map((x) => (
          <g key={x}>
            <line className={`${styles.fade} ${styles.ext}`} x1={x} y1={472} x2={x} y2={494} style={t(2.55, 0.2)} />
            <Tick x={x} y={492} a={2.85} />
          </g>
        ))}
        <text className={styles.dimText} x={699} y={505} style={t(3.0, 0.15)}>5.60</text>
        <text className={styles.dimText} x={862} y={505} style={t(3.0, 0.15)}>4.80</text>
        <text className={styles.dimText} x={1025} y={505} style={t(3.0, 0.15)}>5.60</text>
      </g>

      {/* 4. Furniture */}
      <g>
        {furniture.map((group) => (
          <Shapes key={group.a} a={group.a} shapes={group.shapes} />
        ))}
        {rooms.map((room) => (
          <g key={`${room.name}-${room.x}-${room.y}`} className={styles.fade} style={t(room.a, 0.2)}>
            <text className={styles.roomName} x={room.x} y={room.y}>
              {room.name}
            </text>
            <text className={styles.roomArea} x={room.x} y={room.y + 9}>
              {room.area}
            </text>
          </g>
        ))}
      </g>

      {/* 5. Notes */}
      <g>
        {markers.map((m) => (
          <g key={m.n} className={`${styles.fade} ${styles.pop}`} style={t(m.a, 0.2)}>
            <circle className={styles.marker} cx={m.x} cy={m.y} r={9} />
            <text className={styles.markerText} x={m.x} y={m.y + 3}>
              {m.n}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
