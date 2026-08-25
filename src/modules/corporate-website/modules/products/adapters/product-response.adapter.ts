import type { CompanyProduct, SafProduct } from "../interfaces/Products";
import type { CreateProductFormValues } from "../interfaces/CreateProductForm";
import type {
  BackendProductItem,
  BackendDateArray,
} from "../types/product-api.types";
import { getFileUrl } from "modules/corporate-website/services/files.service";

function formatDateArrayToDisplay(
  arr?: BackendDateArray | string | null,
): string {
  if (!arr) return "";
  if (typeof arr === "string") return arr;
  if (!Array.isArray(arr) || arr.length < 3) return "";

  const [year, month, day] = arr;
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${d}/${m}/${year}`;
}

function formatDateArrayToInput(
  arr?: BackendDateArray | string | null,
): string {
  if (!arr) return "";
  if (typeof arr === "string") return arr.split("T")[0];
  if (!Array.isArray(arr) || arr.length < 3) return "";

  const [year, month, day] = arr;
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function cleanNA(value: string | null | undefined): string {
  if (!value || value === "N/A") return "";
  return value;
}

export function mapBackendProductToProduct(
  raw: unknown,
): CompanyProduct | SafProduct {
  const data = (raw as any)?.data ?? raw;
  const backend = data as Partial<BackendProductItem>;
  const gen = backend.datosGenerales;
  const plazo = backend.plazoDuracion;
  const rent = backend.rentabilidad;

  const base: CompanyProduct = {
    id: String(backend.id ?? ""),
    code: gen?.codigo ?? "",
    name: gen?.nombreProducto ?? "",
    objective: gen?.objetivo ?? "",
    image: gen?.imagen ? getFileUrl(gen.imagen) : null,
    raw: backend,
  };

  if (gen?.fondo || gen?.tipo || gen?.ruc) {
    return {
      ...base,
      fondo: cleanNA(gen?.fondo),
      fondoId: gen?.fondoId ?? "",
      tipo: cleanNA(gen?.tipo),
      tipoId: gen?.tipoId ?? "",
      ruc: cleanNA(gen?.ruc),
      plazo: plazo?.plazoDuracion ?? "",
      plazoDetail: {
        duracion: cleanNA(plazo?.plazoDuracion),
        apartirDe: formatDateArrayToDisplay(plazo?.aPartirDel),
        fechaVigencia: formatDateArrayToDisplay(plazo?.fechaVigenciaHasta),
      },
      rentabilidad: cleanNA(rent?.descripcion),
    } as SafProduct;
  }

  return base;
}

interface MappedProductPageResult {
  productList: (CompanyProduct | SafProduct)[];
  totalElements: number;
  totalPages: number;
}

export function mapProductPageToProductList(
  rawResponse: unknown,
): MappedProductPageResult {
  const anyResp = (rawResponse ?? {}) as Record<string, any>;
  const data = anyResp.data ?? anyResp;
  const content = Array.isArray(data?.content) ? data.content : [];

  const productList = content.map((item: unknown) =>
    mapBackendProductToProduct(item),
  );

  return {
    productList,
    totalElements: data.totalElements ?? productList.length,
    totalPages: data.totalPages ?? 1,
  };
}

export function backendProductToFormValues(
  raw: unknown,
): CreateProductFormValues {
  const data = (raw as any)?.data ?? raw;
  const backend = data as Partial<BackendProductItem>;
  const gen = backend.datosGenerales;
  const plazo = backend.plazoDuracion;
  const rent = backend.rentabilidad;
  const carac = backend.caracteristicasGenerales;
  const com = backend.comisiones;

  return {
    status: gen?.estado ?? true,
    name: gen?.nombreProducto ?? "",
    code: gen?.codigo ?? "",
    creationDate: formatDateArrayToInput(gen?.fechaCreacion),
    image: gen?.imagen ? getFileUrl(gen.imagen) : null,
    objective: cleanNA(gen?.objetivo),
    fondo: cleanNA(gen?.fondo),
    fondoId: gen?.fondoId ?? "",
    tipo: cleanNA(gen?.tipo),
    tipoId: gen?.tipoId ?? "",
    ruc: cleanNA(gen?.ruc),
    plazo: cleanNA(plazo?.plazoDuracion),
    aPartirDe: formatDateArrayToInput(plazo?.aPartirDel),
    fechaVigencia: formatDateArrayToInput(plazo?.fechaVigenciaHasta),
    rentabilidad: cleanNA(rent?.descripcion),
    tipoFondoMutuo: cleanNA(carac?.tipoFondoMutuo),
    plazoSugeridoInversion: cleanNA(carac?.plazoSugeridoInversion),
    disponibilidadRescate: cleanNA(carac?.disponibilidadRescate),
    inversionMinima: String(carac?.inversionMontoMinimo ?? ""),
    tiempoMinimoPermanencia: cleanNA(carac?.tiempoMinimoPermanencia),
    asignacionValorCuota: cleanNA(carac?.asignacionValorCuota),
    comisionSuscripcion: cleanNA(com?.suscripcion),
    comisionUnificada: cleanNA(com?.comisionUnificada),
    comisionVigencia: formatDateArrayToInput(com?.vigenteDesde),
    comisionRescate: cleanNA(com?.rescate),
    introduccion: cleanNA(gen?.introduccion),
    estructura: cleanNA(gen?.estructura),
    finalidad: cleanNA(gen?.finalidad),
    ventajas: cleanNA(gen?.ventajas),
  };
}
