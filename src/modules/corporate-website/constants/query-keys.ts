export const corporateWebsiteQueryKeys = {
  home: ["corporate-website", "home-config"] as const,
  aboutUs: ["corporate-website", "about-config"] as const,
  businesses: ["corporate-website", "businesses"] as const,
  dataProtection: [
    "corporate-website",
    "data-protection-policies",
    "active",
  ] as const,
  termsAndConditions: ["corporate-website", "terms-and-conditions"] as const,
  complaintsBook: ["corporate-website", "complaints-book"] as const,
  generalConfiguration: ["corporate-website", "general-site-settings"] as const,
  formsSettings: ["corporate-website", "forms-settings"] as const,
  navigationOptions: (userId: string, moduleCode: number) =>
    ["corporate-website", "navigation-options", userId, moduleCode] as const,
  leadsContact: (search: string, company: string, page: number, pageSize: number) =>
    ["corporate-website", "leads-contact", search, company, page, pageSize] as const,
  leadsProduct: (search: string, company: string, page: number, pageSize: number) =>
    ["corporate-website", "leads-product", search, company, page, pageSize] as const,
  leadsClaim: (search: string, date: string, page: number, pageSize: number) =>
    ["corporate-website", "leads-claim", search, date, page, pageSize] as const,
  companyTeam: (companyId: number) =>
    ["corporate-website", "company-team", companyId] as const,
  companyTransparency: (companyId: number) =>
    ["corporate-website", "company-transparency", companyId] as const,
  companyAnnouncements: (companyId: number) =>
    ["corporate-website", "company-announcements", companyId] as const,
  companyAbout: (companyId: number) =>
    ["corporate-website", "company-about", companyId] as const,
  companyGeneralInfo: (companyId: number) =>
    ["corporate-website", "company-general-info", companyId] as const,
  news: (search: string, company: string, page: number, pageSize: number) =>
    ["corporate-website", "news", search, company, page, pageSize] as const,
  newsDetail: (id: string | number) =>
    ["corporate-website", "news", "detail", id] as const,
  segempVariables: (codEmp: number, digide: number) =>
    ["corporate-website", "segemp-variables", codEmp, digide] as const,
} as const;
