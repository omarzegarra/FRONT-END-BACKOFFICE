import type { CreateProductFormValues } from "../interfaces/CreateProductForm";
import type { ProductCreateUpdateRequest } from "../types/product-api.types";
import { PRODUCT_COMPANY_ID } from "../constants";

function formatToIsoDateTime(dateStr?: string | null): string | null {
  if (!dateStr || dateStr.trim() === "") return null;
  if (dateStr.includes("T")) return dateStr;
  return `${dateStr}T00:00:00`;
}

function withNAFallback(value: string | null | undefined): string {
  if (!value || value.trim() === "") return "N/A";
  return value;
}

export function formValuesToProductRequest(
  values: CreateProductFormValues,
  companySlug: string,
): ProductCreateUpdateRequest {
  const empresaId = PRODUCT_COMPANY_ID[companySlug] ?? 1;
  const defaultDate = formatToIsoDateTime(values.creationDate);

  return {
    empresaId,
    data: {
      datosGenerales: {
        estado: values.status,
        nombreProducto: values.name,
        fondo: withNAFallback(values.fondo),
        fondoId: values.fondoId || null,
        tipo: withNAFallback(values.tipo),
        tipoId: values.tipoId || null,
        ruc: withNAFallback(values.ruc),
        codigo: values.code,
        fechaCreacion: defaultDate,
        imagen: values.image || "",
        objetivo: withNAFallback(values.objective),
        introduccion: withNAFallback(values.introduccion),
        estructura: withNAFallback(values.estructura),
        finalidad: withNAFallback(values.finalidad),
        ventajas: withNAFallback(values.ventajas),
      },
      plazoDuracion: {
        plazoDuracion: withNAFallback(values.plazo),
        aPartirDel: formatToIsoDateTime(values.aPartirDe) || defaultDate,
        fechaVigenciaHasta:
          formatToIsoDateTime(values.fechaVigencia) || defaultDate,
      },
      rentabilidad: {
        descripcion: withNAFallback(values.rentabilidad),
      },
      caracteristicasGenerales: {
        tipoFondoMutuo: withNAFallback(values.tipoFondoMutuo),
        plazoSugeridoInversion: withNAFallback(values.plazoSugeridoInversion),
        disponibilidadRescate: withNAFallback(values.disponibilidadRescate),
        inversionMontoMinimo: values.inversionMinima?.trim() || null,
        tiempoMinimoPermanencia: withNAFallback(values.tiempoMinimoPermanencia),
        asignacionValorCuota: withNAFallback(values.asignacionValorCuota),
      },
      comisiones: {
        suscripcion: withNAFallback(values.comisionSuscripcion),
        comisionUnificada: withNAFallback(values.comisionUnificada),
        vigenteDesde:
          formatToIsoDateTime(values.comisionVigencia) || defaultDate,
        rescate: withNAFallback(values.comisionRescate),
      },
    },
  };
}
