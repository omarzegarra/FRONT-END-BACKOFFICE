export const getLastDayOfMonth = (monthYear: string) => {
  const [mes, ano] = monthYear.split("/").map(Number);
  const lastDay = new Date(ano, mes, 0).getDate(); 
  const mm = mes.toString().padStart(2, "0");
  const dd = lastDay.toString().padStart(2, "0");
  return `${ano}-${mm}-${dd}`;
};
