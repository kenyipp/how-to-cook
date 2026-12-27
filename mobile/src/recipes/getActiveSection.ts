// `tops` are where each section starts, `offset` is what is just under the section bar
export function getActiveSection({ tops, offset, isAtEnd }: { tops: number[]; offset: number; isAtEnd: boolean }): number {
  // the last sections can be too short to reach the top
  if (isAtEnd) {
    return Math.max(tops.length - 1, 0);
  }
  return Math.max(tops.findLastIndex((top) => top <= offset + 1), 0);
}
