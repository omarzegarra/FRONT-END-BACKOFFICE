import { downloadFile } from "@global/utils/donwloadFile.util";

// Escapa un valor para CSV (comillas, comas, saltos de línea).
const escapeCsv = (value: unknown): string => {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

interface ExportCsvOptions<T> {
  headers: string[]; // títulos de columna en orden
  rows: T[]; // filas a exportar
  mapRow: (row: T) => (string | number)[]; // celdas en el mismo orden que headers
  fileName: string; // nombre de archivo (sin extensión)
}

// Genera un CSV (separador ';' por compatibilidad con Excel en es-PE) con BOM
// y lo descarga usando el util estándar del proyecto.
export const exportTableToCsv = <T,>({
  headers,
  rows,
  mapRow,
  fileName,
}: ExportCsvOptions<T>): void => {
  const sep = ";";
  const headerLine = headers.map(escapeCsv).join(sep);
  const bodyLines = rows.map((row) => mapRow(row).map(escapeCsv).join(sep));
  const content = [headerLine, ...bodyLines].join("\r\n");

  // BOM para que Excel reconozca UTF-8 (acentos: Auditoría, Garantía).
  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });

  downloadFile(blob, `${fileName}.csv`);
};
