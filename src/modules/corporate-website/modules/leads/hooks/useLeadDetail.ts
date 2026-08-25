"use client";

import { useQuery } from "@tanstack/react-query";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import type { Lead, LeadsTabId } from "../interfaces/Leads";
import { getLeadContactById } from "../services/leads-contact.service";
import { mapLeadContactToLead } from "../adapters/leads-contact-response.adapter";
import { getLeadProductById } from "../services/leads-product.service";
import { mapLeadProductToLead } from "../adapters/leads-product-response.adapter";
import { getLeadClaimById } from "../services/leads-claim.service";
import { mapLeadClaimToLead } from "../adapters/leads-claim-response.adapter";

interface UseLeadDetailParams {
  leadId?: string;
  tabId: LeadsTabId;
  enabled?: boolean;
}

export function useLeadDetail({
  leadId,
  tabId,
  enabled = true,
}: UseLeadDetailParams) {
  return useQuery<Lead | null>({
    queryKey: ["corporate-website", "lead-detail", tabId, leadId],
    queryFn: async () => {
      if (!leadId) return null;

      try {
        if (tabId === "leads-contact") {
          const res = await getLeadContactById(leadId);
          return mapLeadContactToLead(res);
        }
        if (tabId === "leads-product") {
          const res = await getLeadProductById(leadId);
          return mapLeadProductToLead(res);
        }
        if (tabId === "leads-claim") {
          const res = await getLeadClaimById(leadId);
          return mapLeadClaimToLead(res);
        }
      } catch (error) {
        console.error("Error fetching lead detail", error);
        return null;
      }
      return null;
    },
    enabled: enabled && !!leadId,
    staleTime: 60_000,
  });
}
