import type { SafPlatformDetailConfig } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";

export type SafPlatformSlug = "fondos-inversion" | "fondos-mutuos";

export interface FondosPlatformAdminViewProps {
  abbreviation: string;
  platformSlug: SafPlatformSlug;
  pageTitle: string;
}
