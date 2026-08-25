"use client";

import { PageHeader } from "modules/corporate-website/shared/PageHeader";

const BREADCRUMB_ITEMS = [
  { label: "Inicio", href: "/intranet/" },
  { label: "Mantenimiento Web Coril", href: "/intranet/corporate-website" },
  { label: "Empresas" },
] as const;

export const BusinessesTableHeader = () => (
  <PageHeader breadcrumbItems={[...BREADCRUMB_ITEMS]} pageTitle="Empresas" />
);
