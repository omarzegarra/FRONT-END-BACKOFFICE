export const normalizePeriodo = (periodo: string) => {
  // acepta M/YYYY o MM/YYYY
  const [month, year] = periodo.split("/");
  return `${month.padStart(2, "0")}/${year}`;
};