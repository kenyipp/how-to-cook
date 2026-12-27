interface Point {
  x: number;
  y: number;
}

const MIN_DISTANCE = 60;
// swipes from the edge belong to the browser's own back gesture
const EDGE = 24;

export function getSwipe({ from, to, width }: { from: Point; to: Point; width: number }): 'next' | 'previous' | null {
  const x = to.x - from.x;
  const y = to.y - from.y;
  const isFromEdge = from.x < EDGE || from.x > width - EDGE;
  if (isFromEdge || Math.abs(x) < MIN_DISTANCE || Math.abs(x) < Math.abs(y) * 2) {
    return null;
  }
  return x < 0 ? 'next' : 'previous';
}
