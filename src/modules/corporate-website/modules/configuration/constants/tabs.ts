export type ConfigurationTabId = "general" | "form";

const BASE_PATH = "/intranet/corporate-website";

export interface ConfigurationTabConfig {
  id: ConfigurationTabId;
  tabLabel: string;
  pageTitle: string;
  path: string;
}

export const CONFIGURATION_TABS: ConfigurationTabConfig[] = [
  { id: "general", tabLabel: "Generales", pageTitle: "Generales", path: `${BASE_PATH}/general` },
  { id: "form", tabLabel: "Formulario", pageTitle: "Formulario", path: `${BASE_PATH}/form` },
];
