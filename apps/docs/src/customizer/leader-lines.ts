export interface Point {
  x: number;
  y: number;
}

/** A line from the middle of a slot's edge to the part of the rig it changes. */
export interface Leader<Id extends string> {
  id: Id;
  from: Point;
  to: Point;
}

/** Closer than this, two lines side by side look like one. */
const minimumGap = 8;

const overlaps = (a1: number, a2: number, b1: number, b2: number) =>
  Math.max(Math.min(a1, a2), Math.min(b1, b2)) <=
  Math.min(Math.max(a1, a2), Math.max(b1, b2)) + minimumGap;

const segments = (points: readonly Point[]) =>
  points.slice(1).map((end, index) => ({ start: points[index] ?? end, end }));

/** Whether two routes touch, cross or run too close. All their segments are level or upright. */
export const collide = (a: readonly Point[], b: readonly Point[]) =>
  segments(a).some((first) =>
    segments(b).some(
      (second) =>
        overlaps(first.start.x, first.end.x, second.start.x, second.end.x) &&
        overlaps(first.start.y, first.end.y, second.start.y, second.end.y),
    ),
  );

const permutations = <Value>(values: readonly Value[]): Value[][] =>
  values.length < 2
    ? [[...values]]
    : values.flatMap((value, index) =>
        permutations(values.toSpliced(index, 1)).map((rest) => [value, ...rest]),
      );

/**
 * Routes the lines on one side of the rig. Each turns once, in its own lane between `start` and
 * `end`. With three lines there are few ways to share the lanes, so this tries them all and takes
 * the first without a collision.
 */
export function routeLeaders<Id extends string>(
  leaders: readonly Leader<Id>[],
  start: number,
  end: number,
): { id: Id; points: Point[] }[] {
  const lanes = leaders.map(
    (_, index) => start + ((end - start) * (index + 1)) / (leaders.length + 1),
  );
  const options = permutations(lanes).map((order) => {
    const routes = leaders.map(({ id, from, to }, index) => {
      const x = order[index] ?? start;
      return { id, points: [from, { x, y: from.y }, { x, y: to.y }, to] };
    });
    const collisions = routes.flatMap((route, index) =>
      routes.slice(index + 1).filter((other) => collide(route.points, other.points)),
    ).length;
    return { routes, collisions };
  });
  return options.toSorted((a, b) => a.collisions - b.collisions)[0]?.routes ?? [];
}
