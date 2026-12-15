const MAX_COLUMNS = 3;
const MIN_ROWS = 6;

// Fill top to bottom first, add a column only after MIN_ROWS rows
export const splitIntoColumns = <T>(items: T[]): T[][] => {
  if (items.length === 0) return [];
  const columnCount = Math.min(MAX_COLUMNS, Math.ceil(items.length / MIN_ROWS));
  const rows = Math.ceil(items.length / columnCount);
  return Array.from({ length: columnCount }, (_, index) =>
    items.slice(index * rows, (index + 1) * rows),
  ).filter((column) => column.length > 0);
};
