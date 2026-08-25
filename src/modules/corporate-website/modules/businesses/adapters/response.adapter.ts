import { getFileUrl } from "../../../services/files.service";
import type { Business } from "../interfaces/Business";
import type { SegempItem } from "../types/businesses-api.types";

const COLOR_MAP: Record<string, string> = {
  rojo: "#D71344",
  azul: "#009DCC",
  verde: "#6CBD45",
  naranja: "#F6921E",
};

const LOGO_MAP: Record<string, string> = {
  "logo.1": "/assets/logos/sab-logo.webp",
  "logo.2": "/assets/logos/saf-logo.webp",
  "logo.3": "/assets/logos/st-logo.webp",
  "logo.4": "/assets/logos/corfid-logo.webp",
};

function mapColor(backendColor: string): string {
  if (!backendColor) return "#14205B";
  const lower = backendColor.toLowerCase().trim();
  return (
    COLOR_MAP[lower] ??
    (backendColor.startsWith("#") ? backendColor : "#14205B")
  );
}

function mapLogo(backendLogo: string): string {
  if (!backendLogo) return "/assets/logos/sab-logo.webp";
  return LOGO_MAP[backendLogo] ?? getFileUrl(backendLogo);
}

/** API response (GET segemp) → Business[] */
export const mapSegempItemsToBusinesses = (items: SegempItem[]): Business[] =>
  items.map((item) => ({
    id: item.idEmp,
    name: item.nomemp,
    abbreviation: item.abreviatura,
    logo: mapLogo(item.logo),
    color: mapColor(item.color),
    published: item.isPublicado,
    order: item.nOrden,
  }));
