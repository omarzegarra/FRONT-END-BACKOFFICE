export const formatDateToYYYYMMDD = (date: Date | string | number): string => {
  let parsedDate: Date;

  if (typeof date === "string" && date.includes("/")) {
    const [day, month, year] = date.split("/").map(Number);
    parsedDate = new Date(year, month - 1, day);
  } else {
    parsedDate = new Date(date);
  }

  if (isNaN(parsedDate.getTime())) {
    throw new Error("Fecha no válida");
  }

  return parsedDate.toISOString().split("T")[0].replace(/-/g, "");
};

export const formatDateFormYYYYMMDD = (date: string) => {
  const [day, month, year] = date.split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

export const formatDateDDMMYYYY = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
};

export const formatDateDDMMYYYYString = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${day.padStart(2, "0")}${month.padStart(2, "0")}${year}`;
};

export const formatHour = (hour: string) => {
  const [hours, minutes] = hour.split(":");
  return `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`;
};

export const formatCompleteDateCompliance = (date: string) => {
  if (!date || date === "-") return "---";
  const [year, hour] = date.split(" ");
  return `${formatDateDDMMYYYY(year)} - ${formatHour(hour)}`;
};

export const formatHourAmPm = (hora: string) => {
  const [h, m] = hora.split(":");
  const horaNum = parseInt(h);

  const hh = (horaNum % 12 || 12);
  const sufijo = horaNum < 12 ? "a.m." : "p.m.";

  return `${hh}:${m} ${sufijo}`;
}

export const formatDate = (date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export const formatDateToString = (date: string) => {
    if (!date) return "";
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
};

export const formatDateTimeDDMMYYYYHHmm = (value: string | null | undefined): string => {
  if (!value) return "-";
  const parsed = new Date(value.trim().replace(" ", "T"));
  if (isNaN(parsed.getTime())) return value;

  const day = String(parsed.getDate()).padStart(2, "0");
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const year = parsed.getFullYear();
  const hours = String(parsed.getHours()).padStart(2, "0");
  const minutes = String(parsed.getMinutes()).padStart(2, "0");

  return `${day}-${month}-${year} ${hours}:${minutes}`;
};

// Igual que la de arriba pero solo la fecha, sin hora -- para columnas
// angostas de tabla (ej. "Fec. Sol.")
export const formatDateOnlyDDMMYYYY = (value: string | null | undefined): string => {
  if (!value) return "-";
  const parsed = new Date(value.trim().replace(" ", "T"));
  if (isNaN(parsed.getTime())) return value;

  const day = String(parsed.getDate()).padStart(2, "0");
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const year = parsed.getFullYear();

  return `${day}-${month}-${year}`;
};