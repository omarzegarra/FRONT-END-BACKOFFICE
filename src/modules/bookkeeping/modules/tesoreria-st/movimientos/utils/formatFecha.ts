export const formatFecha = (fecha: string) => {
  if (!fecha) return "";

  const [year, month, day] = fecha.split("-");

  return `${day}/${month}/${year}`;
};