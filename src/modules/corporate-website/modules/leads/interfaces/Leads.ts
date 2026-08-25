export interface ContactLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time?: string;
  company: string;
  tabId: "leads-contact";
}

export interface ProductLead extends Omit<ContactLead, "tabId"> {
  product: string;
  fondoInversion: string;
  tabId: "leads-product";
}

export interface ClaimLead extends Omit<ContactLead, "tabId"> {
  claimType: string;
  message: string;
  tabId: "leads-claim";
  documentNumber?: string;
  province?: string;
  department?: string;
  address?: string;
  tutorName?: string;
  tutorDni?: string;
  isProject?: boolean;
  itemDetail?: string;
  isClaim?: boolean;
  claimDetail?: string;
  consumerRequest?: string;
  shouldNotify?: boolean;
  acceptedPolicies?: boolean;
  acceptedConsent?: boolean;
}

export type Lead = ContactLead | ProductLead | ClaimLead;

export interface LeadFilters {
  search: string;
  company: string;
  date?: string;
}

export type LeadsTabId = "leads-contact" | "leads-product" | "leads-claim";
