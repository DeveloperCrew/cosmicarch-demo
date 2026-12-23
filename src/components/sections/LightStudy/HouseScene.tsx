import styles from "./HouseScene.module.css";

interface HouseSceneProps {
  step: number;
  label: string;
}

/* ---------- Path helpers (front elevation, 1 unit = 1 SVG px) ---------- */

type Pt = [number, number];

const range = (from: number, to: number, step: number): number[] => {
  const out: number[] = [];
  for (let v = from; v <= to + 1e-6; v += step) out.push(Number(v.toFixed(2)));
  return out;
};

const r1 = (n: number) => Number(n.toFixed(1));
const rect = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}h${w}v${h}h${-w}Z`;
const poly = (list: Pt[]) =>
  `M${list.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
const hLines = (x0: number, x1: number, ys: number[]) =>
  ys.map((y) => `M${x0} ${y}H${x1}`).join("");
const vLines = (xs: number[], y0: number, y1: number) =>
  xs.map((x) => `M${x} ${y0}V${y1}`).join("");

/**
 * Roof tiles or bricks: horizontal courses plus staggered joints.
 * `left` and `right` give the edges of the surface at a given y, so the
 * pattern follows sloped sides.
 */
function courses(
  y0: number,
  y1: number,
  rowHeight: number,
  jointGap: number,
  left: (y: number) => number,
  right: (y: number) => number,
): string {
  let d = "";
  let row = 0;
  for (let y = y0; y < y1 - 0.5; y += rowHeight, row += 1) {
    const top = r1(y);
    const bottom = r1(Math.min(y + rowHeight, y1));
    if (row > 0) d += `M${r1(left(top))} ${top}H${r1(right(top))}`;
    const shift = row % 2 === 0 ? 0 : jointGap / 2;
    for (let x = left(top) + shift + jointGap; x < right(top) - 1; x += jointGap) {
      d += `M${r1(x)} ${top}V${bottom}`;
    }
  }
  return d;
}

/** A pointed leaf that grows from (0,0) upward; placed with a transform. */
const leafPath = (length: number, width: number) =>
  `M0 0C${r1(width)} ${r1(-length * 0.3)} ${r1(width)} ${r1(-length * 0.8)} 0 ${-length}C${r1(-width)} ${r1(-length * 0.8)} ${r1(-width)} ${r1(-length * 0.3)} 0 0Z`;

/* ---------- Static geometry, computed once ---------- */

const GROUND_Y = 388;

/* Boundary walls (faded at the outer edge) */
const WALL_LEFT = poly([[-20, 332], [116, 374], [116, GROUND_Y + 4], [-20, GROUND_Y + 4]]);
const WALL_RIGHT = poly([[650, 335], [756, 346], [756, GROUND_Y + 4], [650, GROUND_Y + 4]]);

/* Right volume: concrete mass, hip roof, slit window, perforated tower */
const MASS = poly([[381, 158], [603, 158], [603, 250], [617, 250], [617, 386], [381, 386]]);
const MASS_JOINTS = `${hLines(381, 603, [203, 228])}${vLines([505, 556], 203, 250)}${vLines([505, 556], 250, 386)}`;
const BIG_ROOF = poly([[381, 96], [601, 96], [641, 153], [381, 153]]);
const bigRoofRight = (y: number) => 601 + (y - 96) * (40 / 57);
const BIG_ROOF_TILES = courses(96, 153, 8.6, 14, () => 381, bigRoofRight);
const BIG_FASCIA = poly([[381, 153], [641, 153], [641, 158], [381, 158]]);
const SLIT = rect(436, 174, 141, 20);
const SLIT_BARS = vLines(range(440, 574, 7.45), 174, 194);
const BIG_BRACKETS = "M418 159L416 176M422 159L420 176M592 159L590 175M597 159L595 175";
const HOLES = range(267, 369, 14.6)
  .flatMap((y) => [570, 586, 602].map((x) => `M${x} ${r1(y)}h7v6h-7Z`))
  .join("");

/* Wood screen beside the tower */
const SCREEN = rect(617, 265, 33, 70);
const SCREEN_SLATS = vLines(range(622, 646, 4.8), 266, 334);

/* Middle volume */
const SMALL_ROOF = poly([[292, 140], [381, 140], [381, 158], [296, 162], [292, 154]]);
const SMALL_ROOF_TILES = courses(140, 162, 7.4, 9, () => 292, () => 381);
const BRICK = rect(296, 160, 105, 72);
const BRICK_COURSES = courses(160, 232, 6, 11, () => 296, () => 401);
const BRICK_BRACKETS = "M297 166L299 188M401 166L399 190";
const ARCH = "M311 222V189A14 14 0 0 1 339 189V222Z";
const ARCH_BARS = "M325 175V222M311 200H339M311 211H339";
const BALCONY_RAILS = hLines(290, 408, [215, 218.5]);
const PLANTER = rect(294, 226, 110, 24);

/* Left volume */
const GABLE_WALL = poly([[129, 152], [129, 98], [203, 50], [291, 104], [291, 152]]);
const GABLE_ROOF = poly([
  [93, 108], [200, 33], [312, 103], [319, 135], [294, 140],
  [291, 105], [203, 52], [131, 98], [129, 138],
]);
const GABLE_EDGE = "M98 111L200 39L309 106";
const GABLE_GLASS = poly([[141, 108], [141, 102], [203, 56], [281, 103], [281, 108]]);
const gableTop = (x: number) =>
  x <= 203 ? 102 - (x - 141) * (46 / 62) : 56 + (x - 203) * (47 / 78);
const GABLE_BARS = [168, 203, 228, 254]
  .map((x) => `M${x} 108V${r1(gableTop(x))}`)
  .join("");
const RAIL_BAND = rect(140, 108, 141, 24);
const RAIL_BARS = vLines(range(145, 277, 8.25), 110, 130);
const RAIL_LINES = hLines(140, 281, [110.5, 129.5]);

const BODY = rect(125, 152, 173, 98);
const BODY_BRACKET = "M118 168L125 164M118 168V176L125 180";
const GLASS_BOX = rect(136, 160, 147, 85);
const WINDOW = rect(185, 177, 79, 66);
const WINDOW_BARS = `${vLines([211.5, 237.5], 177, 243)}${hLines(185, 264, [182])}`;
const BALCONY_GLASS = `${hLines(140, 278, [210])}${vLines([174, 210, 245], 210, 244)}`;

/* Porch */
const CANOPY = poly([[120, 250], [494, 250], [503, 282], [102, 282]]);
const canopyLeft = (y: number) => 120 - (y - 250) * (18 / 32);
const canopyRight = (y: number) => 494 + (y - 250) * (9 / 32);
const CANOPY_TILES = courses(250, 282, 8, 11, canopyLeft, canopyRight);
const BEAM = rect(103, 282, 400, 4);
const PORCH_BACK = rect(122, 286, 366, 100);

const LOW_BRICK = rect(148, 328, 136, 44);
const LOW_BRICK_COURSES = courses(328, 372, 5.5, 10, () => 148, () => 284);
const SLATS_LEFT = vLines(range(153, 201, 6), 289, 372);
const SLATS_RIGHT = vLines(range(266, 281, 5), 289, 372);
const LATTICE = rect(203, 289, 60, 83);
const LATTICE_LINES = `${vLines(range(210, 258, 8), 289, 372)}${hLines(203, 263, range(299, 366, 9.5))}`;

const DOOR_FRAME = rect(290, 285, 117, 80);
const DOOR_BRICK_LEFT = rect(290, 325, 20, 40);
const DOOR_BRICK_RIGHT = rect(358, 325, 49, 40);
const DOOR_BRICK_COURSES = `${courses(325, 365, 5, 9, () => 290, () => 310)}${courses(325, 365, 5, 9, () => 358, () => 407)}`;
const DOOR = rect(310, 289, 48, 73);
const DOOR_LINES = `M334 289V362${vLines([316, 322, 328, 340, 346, 352], 290, 361)}`;
const SIDE_WINDOW = rect(368, 289, 28, 76);
const SIDE_WINDOW_BARS = hLines(368, 396, range(298, 330, 8));
const CHAIR = "M373 365V337H391V365M373 346H391M375 337V326H389V337";
const STEPS_A = rect(298, 372, 98, 5);
const STEPS_B = rect(292, 377, 110, 6);

const JALI = "M424 352V301A16.5 16.5 0 0 1 457 301V352Z";
const JALI_GRID = `${vLines(range(430.5, 451, 6.5), 284, 352)}${hLines(424, 457, range(293, 348, 6.5))}`;
const POT_A = "M429 358h9v6c5 5 5 13 4 19h-17c-1-6-1-14 4-19z";
const POT_B = "M449 352h6v8c8 6 8 14 6 25h-18c-2-11-2-19 6-25z";

const COLUMN_LEFT_UP = rect(125, 286, 12, 34);
const COLUMN_LEFT = rect(116, 318, 23, 70);
const COLUMN_RIGHT_UP = rect(477, 286, 8, 34);
const COLUMN_RIGHT = rect(472, 318, 18, 70);
const STONE_LEFT = courses(318, 388, 7, 8, () => 116, () => 139);
const STONE_RIGHT = courses(318, 388, 7, 8, () => 472, () => 490);

const FLOOR = rect(100, 386, 392, 7);

/* Plants: [x, baseY, length, width, angle] */
type Leaf = [number, number, number, number, number];
const LEAVES_LEFT: Leaf[] = [
  [165, 381, 46, 9, -28],
  [186, 383, 28, 7, 34],
  [176, 381, 40, 8, 8],
  [204, 381, 50, 10, -8],
  [228, 379, 56, 11, 14],
  [247, 381, 44, 9, 34],
  [262, 381, 40, 8, -32],
  [215, 383, 30, 7, -40],
];
const LEAVES_RIGHT: Leaf[] = [
  [506, 383, 60, 11, -12],
  [522, 383, 76, 12, 6],
  [541, 383, 62, 11, 24],
  [556, 383, 44, 9, 46],
  [512, 383, 42, 9, -40],
  [532, 383, 32, 7, -4],
];
const LEAVES_SMALL: Leaf[] = [
  [628, 378, 34, 7, -10],
  [638, 378, 28, 6, 24],
];
const PLANTER_LEAVES: Leaf[] = range(298, 404, 8).map((x, index) => [
  x,
  234 + (index % 3) * 3,
  16 + (index % 2) * 5,
  4,
  index % 2 === 0 ? 150 : -150,
]);

/* ---------- Small drawing helpers ---------- */

type Group = 1 | 2 | 3;

/** Sketch order: structure first (1), then openings (2), then fine details (3). */
function Shape({
  d,
  fill,
  group = 1,
  edge = false,
}: {
  d: string;
  fill: string;
  group?: Group;
  edge?: boolean;
}) {
  return (
    <path
      className={`${styles.ink} ${styles[fill]} ${styles[`g${group}`]} ${edge ? styles.edge : ""}`}
      d={d}
      pathLength={1}
    />
  );
}

function Lines({
  d,
  tone = "detail",
  group = 3,
}: {
  d: string;
  tone?: "detail" | "mull" | "slat";
  group?: Group;
}) {
  return (
    <path
      className={`${styles.ink} ${styles[tone]} ${styles[`g${group}`]}`}
      d={d}
      pathLength={1}
    />
  );
}

function Glass({ d, lit = false }: { d: string; lit?: boolean }) {
  return (
    <>
      <Shape d={d} fill="glass" group={2} />
      {lit ? <path className={styles.glow} d={d} /> : null}
    </>
  );
}

function Plant({ leaves }: { leaves: Leaf[] }) {
  return (
    <>
      {leaves.map(([x, y, length, width, angle], index) => (
        <path
          key={index}
          className={`${styles.ink} ${styles.plant} ${styles.g3}`}
          d={leafPath(length, width)}
          transform={`translate(${x} ${y}) rotate(${angle})`}
          pathLength={1}
        />
      ))}
    </>
  );
}

/* ---------- Scene ---------- */

export function HouseScene({ step, label }: HouseSceneProps) {
  return (
    <svg
      className={styles.scene}
      data-step={step}
      viewBox="-20 26 776 380"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id="ground-fade" x1="0" x2="1" y1="0" y2="0">
          <stop className={styles.groundStop} offset="0" stopOpacity="0" />
          <stop className={styles.groundStop} offset="0.1" stopOpacity="1" />
          <stop className={styles.groundStop} offset="0.9" stopOpacity="1" />
          <stop className={styles.groundStop} offset="1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wall-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.14" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="wall-mask" maskUnits="userSpaceOnUse" x="-20" y="300" width="776" height="110">
          <rect x="-20" y="300" width="776" height="110" fill="url(#wall-fade)" />
        </mask>
        <linearGradient id="glow-grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffdc9a" />
          <stop offset="1" stopColor="#f0a04b" />
        </linearGradient>
        <clipPath id="jali-clip">
          <path d={JALI} />
        </clipPath>
      </defs>

      {/* Ground, fading out at both ends */}
      <rect className={styles.ground} x="-20" y={GROUND_Y} width="776" height="22" fill="url(#ground-fade)" />

      {/* Boundary walls */}
      <g mask="url(#wall-mask)">
        <Shape d={WALL_LEFT} fill="concrete" />
        <Shape d={WALL_RIGHT} fill="concrete" />
      </g>

      {/* Wood screen */}
      <Shape d={SCREEN} fill="wood" />
      <Lines d={SCREEN_SLATS} tone="slat" />

      {/* Right volume */}
      <Shape d={MASS} fill="concrete" edge />
      <Lines d={MASS_JOINTS} />
      <Glass d={SLIT} lit />
      <Lines d={SLIT_BARS} tone="mull" group={2} />
      <Lines d={BIG_BRACKETS} tone="mull" group={2} />
      <Shape d={BIG_ROOF} fill="tile" edge />
      <Lines d={BIG_ROOF_TILES} />
      <Shape d={BIG_FASCIA} fill="fascia" />
      <path className={styles.band} d={rect(381, 158, 222, 9)} />
      <path className={`${styles.ink} ${styles.holes} ${styles.g3}`} d={HOLES} pathLength={1} />

      {/* Middle volume */}
      <Shape d={SMALL_ROOF} fill="tile" edge />
      <Lines d={SMALL_ROOF_TILES} />
      <Shape d={BRICK} fill="brick" />
      <Lines d={BRICK_COURSES} />
      <Lines d={BRICK_BRACKETS} tone="mull" group={2} />
      <path className={styles.band} d={rect(296, 162, 105, 7)} />
      <Glass d={ARCH} lit />
      <Lines d={ARCH_BARS} tone="mull" group={2} />
      <Shape d={PLANTER} fill="concrete" />
      <Lines d={BALCONY_RAILS} tone="mull" group={2} />
      <Plant leaves={PLANTER_LEAVES} />

      {/* Left volume */}
      <Shape d={GABLE_WALL} fill="concrete" />
      <Glass d={GABLE_GLASS} lit />
      <Lines d={GABLE_BARS} tone="mull" group={2} />
      <Shape d={RAIL_BAND} fill="concrete" group={2} />
      <Lines d={RAIL_LINES} tone="mull" group={2} />
      <Lines d={RAIL_BARS} tone="mull" />
      <Shape d={BODY} fill="concrete" edge />
      <Lines d={BODY_BRACKET} tone="mull" group={2} />
      <Glass d={GLASS_BOX} />
      <Glass d={WINDOW} lit />
      <Lines d={WINDOW_BARS} tone="mull" group={2} />
      <Lines d={BALCONY_GLASS} tone="mull" group={2} />
      <Shape d={GABLE_ROOF} fill="tile" edge />
      <Lines d={GABLE_EDGE} />

      {/* Porch */}
      <Shape d={PORCH_BACK} fill="inner" />
      <Shape d={LOW_BRICK} fill="brick" />
      <Lines d={LOW_BRICK_COURSES} />
      <Lines d={SLATS_LEFT} tone="slat" />
      <Lines d={SLATS_RIGHT} tone="slat" />
      <Shape d={LATTICE} fill="inner" group={2} />
      <Lines d={LATTICE_LINES} tone="slat" />

      <Shape d={DOOR_FRAME} fill="inner2" group={2} />
      <Shape d={DOOR_BRICK_LEFT} fill="brick" group={2} />
      <Shape d={DOOR_BRICK_RIGHT} fill="brick" group={2} />
      <Lines d={DOOR_BRICK_COURSES} />
      <Shape d={DOOR} fill="wood" group={2} />
      <Lines d={DOOR_LINES} tone="slat" />
      <Glass d={SIDE_WINDOW} lit />
      <Lines d={SIDE_WINDOW_BARS} tone="slat" />
      <Lines d={CHAIR} tone="slat" />
      <Shape d={STEPS_A} fill="concrete" group={2} />
      <Shape d={STEPS_B} fill="concrete" group={2} />

      <Shape d={JALI} fill="jali" group={2} />
      <g clipPath="url(#jali-clip)">
        <Lines d={JALI_GRID} tone="slat" />
      </g>
      <Shape d={POT_A} fill="pot" group={3} />
      <Shape d={POT_B} fill="pot" group={3} />

      <Shape d={COLUMN_LEFT_UP} fill="concrete" />
      <Shape d={COLUMN_LEFT} fill="stone" />
      <Lines d={STONE_LEFT} />
      <Shape d={COLUMN_RIGHT_UP} fill="concrete" />
      <Shape d={COLUMN_RIGHT} fill="stone" />
      <Lines d={STONE_RIGHT} />
      <Shape d={FLOOR} fill="concrete" />

      <path className={styles.porchGlow} d={PORCH_BACK} />

      {/* Canopy */}
      <Shape d={CANOPY} fill="tile" edge />
      <Lines d={CANOPY_TILES} />
      <Shape d={BEAM} fill="trim" />
      <path className={styles.band} d={rect(122, 286, 366, 14)} />

      {/* Plants */}
      <Plant leaves={LEAVES_LEFT} />
      <Plant leaves={LEAVES_RIGHT} />
      <Plant leaves={LEAVES_SMALL} />

      <rect className={styles.contact} x="100" y="393" width="392" height="4" />
    </svg>
  );
}
