export const generatePaginationNumber = (currentPage: number, totalPages: number): (number | string)[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  const result: (number | string)[] = [1];

  if (left > 2) result.push("...");

  for (let i = left; i <= right; i++) result.push(i);

  if (right < totalPages - 1) result.push("...");

  result.push(totalPages);

  return result;
};
