import { CompanyType } from "@global/constants/enums";

interface CompanyTypeProps {
  name: string;
  color: "yellow" | "green" | "red" | "blue";
  logo: string;
  type: CompanyType;
}

export const TYPE_COMPANY:CompanyTypeProps[] = [
  {
    name: "Grupo Coril Sociedad Administradora de Fondos S.A.",
    color: "yellow",
    logo: "company-1",
    type: CompanyType.SAF,
  },
  {
    name: "Grupo Coril Sociedad Titulizadora",
    color: "green",
    logo: "company-2",
    type: CompanyType.ST,
  },
  {
    name: "Grupo Coril Sociedad Agente de Bolsa",
    color: "red",
    logo: "company-3",
    type: CompanyType.SAB,
  },
  {
    name: "Grupo Coril Corporación Fiduciaria",
    color: "blue",
    logo: "company-4",
    type: CompanyType.CORFID,
  },
]