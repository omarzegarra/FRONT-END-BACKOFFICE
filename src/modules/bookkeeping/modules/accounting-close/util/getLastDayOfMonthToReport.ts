export const getLastDayOfMonthToReport = (monthYear: string) => {
  const [mes, ano] = monthYear.split("/").map(Number);

  // Último día del mes (truco estándar de JS)
  const lastDay = new Date(ano, mes, 0).getDate();

  const dd = lastDay.toString().padStart(2, "0");
  const mm = mes.toString().padStart(2, "0");

  // dd/mm/aaaa
  return `${dd}/${mm}/${ano}`;
};