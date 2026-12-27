export type PaginationRangeToken = number | 'ellipsis-start' | 'ellipsis-end';

function range(start: number, end: number): number[] {
  const length = Math.max(0, end - start + 1);

  return Array.from({ length }, (_, index) => start + index);
}

/**
 * Pure range builder returning page numbers and ellipsis markers for Pagination.
 */
export function getPaginationRange(
  total: number,
  currentPage: number,
  siblings = 1,
  boundaries = 1,
): PaginationRangeToken[] {
  const safeTotal = Math.max(1, Math.floor(total));
  const safePage = Math.min(safeTotal, Math.max(1, Math.floor(currentPage)));
  const totalSlots = siblings * 2 + 3 + boundaries * 2;

  if (totalSlots >= safeTotal) {
    return range(1, safeTotal);
  }

  const leftSibling = Math.max(safePage - siblings, boundaries + 1);
  const rightSibling = Math.min(safePage + siblings, safeTotal - boundaries);
  const showLeftEllipsis = leftSibling > boundaries + 2;
  const showRightEllipsis = rightSibling < safeTotal - boundaries - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftCount = siblings * 2 + boundaries + 2;

    return [
      ...range(1, leftCount),
      'ellipsis-end',
      ...range(safeTotal - boundaries + 1, safeTotal),
    ];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightCount = boundaries + 1 + siblings * 2;

    return [...range(1, boundaries), 'ellipsis-start', ...range(safeTotal - rightCount, safeTotal)];
  }

  return [
    ...range(1, boundaries),
    'ellipsis-start',
    ...range(leftSibling, rightSibling),
    'ellipsis-end',
    ...range(safeTotal - boundaries + 1, safeTotal),
  ];
}
