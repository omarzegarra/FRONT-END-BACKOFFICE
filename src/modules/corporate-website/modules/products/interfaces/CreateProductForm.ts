export interface BaseProductFormValues {
  status: boolean;
  name: string;
  code: string;
  creationDate: string;
  image: string | null;
  objective: string;
}

export interface SafProductFormValues extends BaseProductFormValues {
  fondo: string;
  fondoId: string;
  tipo: string;
  tipoId: string;
  ruc: string;
  plazo: string;
  aPartirDe: string;
  fechaVigencia: string;
  rentabilidad: string;
  tipoFondoMutuo: string;
  plazoSugeridoInversion: string;
  disponibilidadRescate: string;
  inversionMinima: string;
  tiempoMinimoPermanencia: string;
  asignacionValorCuota: string;
  comisionSuscripcion: string;
  comisionUnificada: string;
  comisionVigencia: string;
  comisionRescate: string;
}

export interface CorfidProductFormValues extends BaseProductFormValues {
  introduccion: string;
  estructura: string;
  finalidad: string;
  ventajas: string;
}

export type CreateProductFormValues = Partial<SafProductFormValues> &
  Partial<CorfidProductFormValues> &
  BaseProductFormValues;
