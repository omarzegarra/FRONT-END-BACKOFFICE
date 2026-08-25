import { LeadsTabId } from "../interfaces/Leads";

export const LEADS_DEFAULT_PAGE_SIZE = 5;
export const LEADS_COMPANY_FILTER_ALL = "all";

export const LEADS_COMPANIES = [
  "Sociedad Agente de Bolsa",
  "Sociedad Administradora de Fondos",
  "Sociedad Titularizadora",
  "Corporación Fiduciaria",
] as const;

export const LEADS_PAGE_SIZE_OPTIONS = [5, 10, 20] as const;

export interface LeadsTabConfig {
  id: LeadsTabId;
  tabLabel: string;
  pageTitle: string;
  path: string;
}

export const LEADS_TABS: LeadsTabConfig[] = [
  {
    id: "leads-contact",
    tabLabel: "Contacto",
    pageTitle: "Contacto",
    path: "/intranet/corporate-website/leads-contact",
  },
  {
    id: "leads-product",
    tabLabel: "Contacto empresa",
    pageTitle: "Contacto empresa",
    path: "/intranet/corporate-website/leads-product",
  },
  {
    id: "leads-claim",
    tabLabel: "Reclamos",
    pageTitle: "Reclamos",
    path: "/intranet/corporate-website/leads-claim",
  },
] as const;
