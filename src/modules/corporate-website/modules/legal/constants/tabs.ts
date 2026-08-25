export type LegalTabId =
  | "data-protection"
  | "terms-and-conditions"
  | "complaints-book";

const BASE_PATH = "/intranet/corporate-website";

export interface LegalTabConfig {
  id: LegalTabId;
  tabLabel: string;
  pageTitle: string;
  path: string;
}

export const LEGAL_TABS: LegalTabConfig[] = [
  {
    id: "data-protection",
    tabLabel: "Protección de Datos",
    pageTitle: "Política de Protección de Datos",
    path: `${BASE_PATH}/data-protection`,
  },
  {
    id: "terms-and-conditions",
    tabLabel: "Términos y condiciones",
    pageTitle: "Términos y condiciones",
    path: `${BASE_PATH}/terms-and-conditions`,
  },
  {
    id: "complaints-book",
    tabLabel: "Libro de Reclamaciones",
    pageTitle: "Libro de Reclamaciones",
    path: `${BASE_PATH}/complaints-book`,
  },
];
