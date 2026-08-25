import type { SortOption } from "../shared/EmisionesTableFilterBar";

export function parseFechaToSort(val: any): number {
  if (!val) return 0;
  if (val instanceof Date) return val.getTime();
  if (typeof val === "number") return val;
  const str = String(val).trim();
  // Formato DD/MM/YYYY (AS400 / backend)
  if (str.includes("/")) {
    const parts = str.split("/");
    if (parts.length === 3) {
      return new Date(
        Number(parts[2]),
        Number(parts[1]) - 1,
        Number(parts[0]),
      ).getTime();
    }
  }
  // Formato ISO / YYYY-MM-DD
  const t = new Date(str).getTime();
  return isNaN(t) ? 0 : t;
}

function normalizeEstado(estado: string): string {
  return estado
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/s\b/g, "")
    .trim();
}

export function sortAndFilterEmisiones<T extends Record<string, any>>(
  items: T[],
  filters: {
    sortBy?: SortOption;
    tipoInstrumento?: string;
    estado?: string;
  },
): T[] {
  let result = [...items];

  // 1. Filtrado por Estado
  if (filters.estado && filters.estado !== "todo") {
    const targetEstado = normalizeEstado(filters.estado);
    result = result.filter((item) => {
      const normEstado = normalizeEstado(String(item.estado || ""));
      return (
        normEstado.includes(targetEstado) || targetEstado.includes(normEstado)
      );
    });
  }

  // 2. Filtrado por Tipo de Instrumento
  if (
    filters.tipoInstrumento &&
    filters.tipoInstrumento !== "Todos los instrumentos" &&
    filters.tipoInstrumento !== "todos"
  ) {
    const targetNorm = normalizeString(filters.tipoInstrumento);
    result = result.filter((item) => {
      const rawInst = String(item.tipoInstrumento || item.instrumento || "");
      const instNorm = normalizeString(rawInst);
      return (
        instNorm === targetNorm ||
        instNorm.includes(targetNorm) ||
        targetNorm.includes(instNorm)
      );
    });
  }

  // 3. Ordenamiento (solo por fecha de emisión)
  const sortBy = filters.sortBy ?? "emission_desc";

  result.sort((a, b) => {
    const dateA = parseFechaToSort(a.fechaEmision ?? a.fecEmision);
    const dateB = parseFechaToSort(b.fechaEmision ?? b.fecEmision);

    if (sortBy === "emission_asc") {
      return dateA - dateB; // más antigua primero
    }
    // emission_desc (default)
    return dateB - dateA; // más reciente primero
  });

  return result;
}
