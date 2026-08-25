export { LeadsContainer, LeadDetailContainer } from "./container";

export { useLeads } from "./hooks/useLeads";
export type { UseLeadsReturn } from "./hooks/useLeads";
export type { Lead, LeadFilters, LeadsTabId } from "./interfaces/Leads";
export type { ContactLead, ProductLead, ClaimLead } from "./interfaces/Leads";
export {
  LEADS_TABS,
  LEADS_DEFAULT_PAGE_SIZE,
  LEADS_COMPANY_FILTER_ALL,
  LEADS_COMPANIES,
  LEADS_PAGE_SIZE_OPTIONS,
} from "./constants";
export type { LeadsTabConfig } from "./constants";
