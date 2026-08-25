export type ProductCompanyId = "sab" | "saf" | "st" | "corfid";

export interface ProductCompanyConfig {
  id: ProductCompanyId;
  slug: string;
  logoSrc: string;
  brandName: string;
  subtitle: string;
  title: string;
  barColor: string;
}

export type ProductsTabId = "productos" | "configuracion";

export interface ProductTabConfig {
  id: ProductsTabId;
  label: string;
  path: string;
}

export interface CompanyProduct {
  id: string;
  code: string;
  name: string;
  objective: string;
  image?: string | null;
  raw?: any;
}

export interface SafProduct extends CompanyProduct {
  fondo: string;
  fondoId: string;
  tipo: string;
  tipoId: string;
  ruc: string;
  plazo: string;
  plazoDetail: {
    duracion: string;
    apartirDe: string;
    fechaVigencia: string;
  };
  rentabilidad: string;
}
