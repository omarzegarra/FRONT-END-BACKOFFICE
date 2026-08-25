import type {
  ProductCompanyId,
  ProductCompanyConfig,
  ProductTabConfig,
} from "../interfaces/Products";
export type {
  ProductCompanyId,
  ProductCompanyConfig,
  ProductTabConfig,
} from "../interfaces/Products";

export const PRODUCTS_TABS: ProductTabConfig[] = [
  {
    id: "productos",
    label: "Productos",
    path: "/intranet/corporate-website/products",
  },
  {
    id: "configuracion",
    label: "Configuración",
    path: "/intranet/corporate-website/products/configuracion",
  },
];

export const PRODUCT_COMPANIES: ProductCompanyConfig[] = [
  {
    id: "sab",
    slug: "sab",
    logoSrc: "/assets/logos-productos/logo-productos-sab.webp",
    brandName: "GRUPO CORIL",
    subtitle: "SOCIEDAD AGENTE DE BOLSA",
    title: "Sociedad Agente de Bolsa",
    barColor: "#D71344",
  },
  {
    id: "saf",
    slug: "saf",
    logoSrc: "/assets/logos-productos/logo-productos-saf.webp",
    brandName: "GRUPO CORIL",
    subtitle: "SOCIEDAD ADMINISTRADORA DE FONDOS S.A.",
    title: "Sociedad Administradora de Fondos S.A.",
    barColor: "#E67E22",
  },
  {
    id: "st",
    slug: "st",
    logoSrc: "/assets/logos-productos/logo-productos-st.webp",
    brandName: "GRUPO CORIL",
    subtitle: "SOCIEDAD TITULIZADORA",
    title: "Sociedad Titulizadora",
    barColor: "#27AE60",
  },
  {
    id: "corfid",
    slug: "corfid",
    logoSrc: "/assets/logos-productos/logo-productos-corfid.webp",
    brandName: "CORFID",
    subtitle: "CORPORACIÓN FIDUCIARIA",
    title: "Corporación Fiduciaria",
    barColor: "#3498DB",
  },
];

export const PRODUCT_COMPANY_ID: Record<string, number> = {
  sab: 1,
  saf: 2,
  st: 3,
  corfid: 4,
};

export const PRODUCT_ID_TO_COMPANY: Record<number, ProductCompanyId> =
  Object.entries(PRODUCT_COMPANY_ID).reduce(
    (acc, [key, value]) => ({ ...acc, [value]: key as ProductCompanyId }),
    {} as Record<number, ProductCompanyId>,
  );

// Mapeo de slug → codemp AS400 usado en segemp_varible
export const PRODUCT_COMPANY_SEGEMP_CODEMP: Record<string, number> = {
  sab: 21,
  saf: 23,
  st: 22,
};
