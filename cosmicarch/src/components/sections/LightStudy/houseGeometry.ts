/**
 * Tiny oblique projection used to draw the house as plain SVG.
 * Scene units: x runs along the long side, y across it, z is height.
 * Output coordinates live in the SVG viewBox.
 */
export type Point = [number, number];

const ORIGIN: Point = [620, 208];
const AXIS_X: Point = [15.3, 8.1];
const AXIS_Y: Point = [-15.3, 17.5];
const UNIT_Z = 19;

export function project(x: number, y: number, z = 0): Point {
  return [
    ORIGIN[0] + x * AXIS_X[0] + y * AXIS_Y[0],
    ORIGIN[1] + x * AXIS_X[1] + y * AXIS_Y[1] - z * UNIT_Z,
  ];
}

export function polygon(...points: Point[]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

export interface BoxFaces {
  top: string;
  front: string;
  side: string;
}

/** The three faces of a box that the camera can see. */
export function box(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z0: number,
  z1: number,
): BoxFaces {
  return {
    top: polygon(
      project(x0, y0, z1),
      project(x1, y0, z1),
      project(x1, y1, z1),
      project(x0, y1, z1),
    ),
    front: polygon(
      project(x0, y1, z0),
      project(x1, y1, z0),
      project(x1, y1, z1),
      project(x0, y1, z1),
    ),
    side: polygon(
      project(x1, y0, z0),
      project(x1, y1, z0),
      project(x1, y1, z1),
      project(x1, y0, z1),
    ),
  };
}

/** A flat rectangle lying at height z. */
export function flat(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z: number,
): string {
  return polygon(
    project(x0, y0, z),
    project(x1, y0, z),
    project(x1, y1, z),
    project(x0, y1, z),
  );
}

/** Builds an SVG path made of separate straight segments. */
export function segments(list: Array<[Point, Point]>): string {
  return list
    .map(
      ([[ax, ay], [bx, by]]) =>
        `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`,
    )
    .join("");
}

export interface Circle {
  cx: number;
  cy: number;
  r: number;
}

const CANOPY_BLOBS: Array<[number, number, number]> = [
  [-0.55, 0.1, 0.55],
  [0, -0.25, 0.62],
  [0.55, 0.05, 0.5],
  [-0.25, 0.38, 0.5],
  [0.35, 0.4, 0.45],
  [-0.72, -0.12, 0.4],
  [0.72, -0.2, 0.4],
];

/** A bumpy tree crown made from overlapping circles. */
export function canopy(cx: number, cy: number, rx: number, ry: number): Circle[] {
  const base = Math.min(rx, ry);
  return CANOPY_BLOBS.map(([dx, dy, size]) => ({
    cx: cx + dx * rx,
    cy: cy + dy * ry,
    r: size * base * 1.15,
  }));
}

const SHRUB_BLOBS: Array<[number, number, number]> = [
  [-0.5, 0, 0.6],
  [0.5, -0.05, 0.58],
  [0, -0.5, 0.65],
  [-0.2, 0.3, 0.55],
  [0.35, 0.3, 0.5],
];

/** A round shrub made of overlapping circles. */
export function shrub(cx: number, cy: number, size: number): Circle[] {
  return SHRUB_BLOBS.map(([dx, dy, r]) => ({
    cx: cx + dx * size,
    cy: cy + dy * size,
    r: r * size,
  }));
}
