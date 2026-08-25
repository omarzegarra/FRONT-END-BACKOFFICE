"use client";

import { useState, useCallback, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import type { Lead, LeadFilters, LeadsTabId } from "../interfaces/Leads";
import {
  LEADS_DEFAULT_PAGE_SIZE,
  LEADS_COMPANY_FILTER_ALL,
  LEADS_TABS,
} from "../constants";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import {
  getLeadsContactPage,
  deleteLeadContact,
} from "../services/leads-contact.service";
import { mapLeadsContactPageToLeads } from "../adapters/leads-contact-response.adapter";
import {
  deleteLeadClaim,
  exportLeadsClaimExcel,
  getLeadsClaimPage,
} from "../services/leads-claim.service";
import { mapLeadsClaimPageToLeads } from "../adapters/leads-claim-response.adapter";
import {
  deleteLeadProduct,
  exportLeadsProductExcel,
  getLeadsProductPage,
} from "../services/leads-product.service";
import { exportLeadsContactExcel } from "../services/leads-contact.service";
import { mapLeadsProductPageToLeads } from "../adapters/leads-product-response.adapter";

const LEADS_TAB_IDS: LeadsTabId[] = [
  "leads-contact",
  "leads-product",
  "leads-claim",
];

function formatDateToISO(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  const parts = dateStr.split("/");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function hasAccessToOption(opt: {
  pathName?: string;
  accesos?: string;
}): boolean {
  if (opt.accesos === "N") return false;
  if (opt.accesos === "Y") return true;
  if (opt.accesos === undefined || opt.accesos === null || opt.accesos === "")
    return true;
  return false;
}

const initialFilters: LeadFilters = {
  search: "",
  company: LEADS_COMPANY_FILTER_ALL,
  date: "",
};

export function useLeads(
  initialTab: LeadsTabId = "leads-contact",
  isActiveModule: boolean = true,
) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const options = useNavigationStore((state) => state.options);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const tabConfigs = useMemo(() => {
    if (moduleSelected?.pathName !== "corporate-website" || !options?.length) {
      return [...LEADS_TABS];
    }
    const allowedPathNames = new Set(
      options
        .filter(
          (opt) =>
            hasAccessToOption(opt) &&
            LEADS_TAB_IDS.includes(opt.pathName as LeadsTabId),
        )
        .map((opt) => opt.pathName),
    );
    return LEADS_TABS.filter((tab) => allowedPathNames.has(tab.id));
  }, [options, moduleSelected?.pathName]);

  const [activeTab, setActiveTab] = useState<LeadsTabId>(initialTab);
  const [filters, setFilters] = useState<LeadFilters>(initialFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<LeadFilters>(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(LEADS_DEFAULT_PAGE_SIZE);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const isContactTab = activeTab === "leads-contact";
  const isProductTab = activeTab === "leads-product";
  const isClaimTab = activeTab === "leads-claim";

  const leadsContactQuery = useQuery({
    queryKey: corporateWebsiteQueryKeys.leadsContact(
      appliedFilters.search ?? "",
      appliedFilters.company ?? LEADS_COMPANY_FILTER_ALL,
      page,
      pageSize,
    ),
    queryFn: () =>
      getLeadsContactPage({
        page: page - 1,
        size: pageSize,
        nombre: appliedFilters.search || undefined,
        empresa:
          appliedFilters.company &&
          appliedFilters.company !== LEADS_COMPANY_FILTER_ALL
            ? appliedFilters.company
            : undefined,
      }),
    enabled: isActiveModule && isContactTab,
    staleTime: 60_000,
  });

  const contactMapped = useMemo(
    () => mapLeadsContactPageToLeads(leadsContactQuery.data ?? null),
    [leadsContactQuery.data],
  );

  // ---- leads-product: GET /leads-producto ----
  const leadsProductQuery = useQuery({
    queryKey: corporateWebsiteQueryKeys.leadsProduct(
      appliedFilters.search ?? "",
      appliedFilters.company ?? LEADS_COMPANY_FILTER_ALL,
      page,
      pageSize,
    ),
    queryFn: () =>
      getLeadsProductPage({
        page: page - 1,
        size: pageSize,
        nombre: appliedFilters.search || undefined,
        companyName:
          appliedFilters.company &&
          appliedFilters.company !== LEADS_COMPANY_FILTER_ALL
            ? appliedFilters.company
            : undefined,
      }),
    enabled: isActiveModule && isProductTab,
    staleTime: 60_000,
  });

  const productMapped = useMemo(
    () => mapLeadsProductPageToLeads(leadsProductQuery.data ?? null),
    [leadsProductQuery.data],
  );

  const leadsClaimQuery = useQuery({
    queryKey: corporateWebsiteQueryKeys.leadsClaim(
      appliedFilters.search,
      appliedFilters.date ?? "",
      page,
      pageSize,
    ),
    queryFn: () =>
      getLeadsClaimPage({
        page: page - 1,
        size: pageSize,
        email: appliedFilters.search || undefined,
        fecha: formatDateToISO(appliedFilters.date),
      }),
    enabled: isActiveModule && isClaimTab,
    staleTime: 60_000,
  });

  const claimMapped = useMemo(
    () => mapLeadsClaimPageToLeads(leadsClaimQuery.data ?? null),
    [leadsClaimQuery.data],
  );

  const {
    leads: contactLeads,
    totalElements: contactTotalElements,
    totalPages: contactTotalPages,
  } = contactMapped;
  const {
    leads: productLeads,
    totalElements: productTotalElements,
    totalPages: productTotalPages,
  } = productMapped;
  const {
    leads: claimLeads,
    totalElements: claimTotalElements,
    totalPages: claimTotalPages,
  } = claimMapped;

  const totalEntries = isContactTab
    ? contactTotalElements
    : isProductTab
      ? productTotalElements
      : isClaimTab
        ? claimTotalElements
        : 0;
  const totalPages = isContactTab
    ? Math.max(1, contactTotalPages)
    : isProductTab
      ? Math.max(1, productTotalPages)
      : isClaimTab
        ? Math.max(1, claimTotalPages)
        : 1;

  const leadsList = useMemo(() => {
    if (isContactTab) return contactLeads;
    if (isProductTab) return productLeads;
    if (isClaimTab) return claimLeads;
    return [];
  }, [
    isContactTab,
    isProductTab,
    isClaimTab,
    contactLeads,
    productLeads,
    claimLeads,
  ]);

  const handleTabChange = useCallback((tab: LeadsTabId) => {
    setActiveTab(tab);
    setPage(1);
    setSelectedIds([]);
  }, []);

  const handleFilterChange = useCallback((newFilters: LeadFilters) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback(() => {
    setAppliedFilters(filters);
    setPage(1);
  }, [filters]);

  const handleClearFilters = useCallback(() => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage((prev) => Math.max(1, newPage));
  }, []);

  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  }, []);

  const handleSelectAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        setSelectedIds(leadsList.map((l) => l.id));
      } else {
        setSelectedIds([]);
      }
    },
    [leadsList],
  );

  const handleSelectOne = useCallback((id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    }
  }, []);

  const currentTabConfig = useMemo(
    () => tabConfigs.find((t) => t.id === activeTab),
    [tabConfigs, activeTab],
  );

  const handleViewDetail = useCallback(
    (lead: Lead) => {
      router.push(`${currentTabConfig?.path ?? ""}/detail/${lead.id}`);
    },
    [router, currentTabConfig],
  );

  const handleCloseDetailModal = useCallback(() => {
    setSelectedLead(null);
  }, []);

  const handleDelete = useCallback((id: string) => {
    setPendingDeleteId(id);
    setConfirmDeleteOpen(true);
  }, []);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const deleteContactMutation = useMutation({
    mutationFn: (id: string) => deleteLeadContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.leadsContact(
          appliedFilters.search ?? "",
          appliedFilters.company ?? LEADS_COMPANY_FILTER_ALL,
          page,
          pageSize,
        ),
      });
    },
  });

  const deleteClaimMutation = useMutation({
    mutationFn: (id: string) => deleteLeadClaim(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.leadsClaim(
          appliedFilters.search,
          appliedFilters.date ?? "",
          page,
          pageSize,
        ),
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id: string) => deleteLeadProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.leadsProduct(
          appliedFilters.search ?? "",
          appliedFilters.company ?? LEADS_COMPANY_FILTER_ALL,
          page,
          pageSize,
        ),
      });
    },
  });

  const handleConfirmDelete = useCallback(() => {
    if (!pendingDeleteId) return;
    if (isContactTab) {
      deleteContactMutation.mutate(pendingDeleteId);
    }
    if (isProductTab) {
      deleteProductMutation.mutate(pendingDeleteId);
    }
    if (isClaimTab) {
      deleteClaimMutation.mutate(pendingDeleteId);
    }
    setConfirmDeleteOpen(false);
    setPendingDeleteId(null);
  }, [
    deleteClaimMutation,
    deleteProductMutation,
    isProductTab,
    isClaimTab,
    page,
    pageSize,
    appliedFilters.search,
    pendingDeleteId,
  ]);

  const handleCloseConfirmDelete = useCallback(() => {
    setConfirmDeleteOpen(false);
    setPendingDeleteId(null);
  }, []);

  const handleExport = useCallback(async () => {
    const fileName =
      activeTab === "leads-contact"
        ? "leads-contacto.xlsx"
        : activeTab === "leads-product"
          ? "leads-producto.xlsx"
          : "leads-reclamos.xlsx";

    try {
      if (isContactTab) {
        const response = await exportLeadsContactExcel({
          nombre: appliedFilters.search || undefined,
          empresa:
            appliedFilters.company &&
            appliedFilters.company !== LEADS_COMPANY_FILTER_ALL
              ? appliedFilters.company
              : undefined,
          ids: selectedIds.map(Number),
        });
        downloadFile(response, fileName);
      } else if (isProductTab) {
        const response = await exportLeadsProductExcel({
          nombre: appliedFilters.search || undefined,
          companyName:
            appliedFilters.company &&
            appliedFilters.company !== LEADS_COMPANY_FILTER_ALL
              ? appliedFilters.company
              : undefined,
          ids: selectedIds.map(Number),
        });
        downloadFile(response, fileName);
      } else if (isClaimTab) {
        const response = await exportLeadsClaimExcel({
          email: appliedFilters.search || undefined,
          fecha: formatDateToISO(appliedFilters.date),
          ids: selectedIds.map(Number),
        });
        downloadFile(response, fileName);
      }
      toast.success("Exportación descargada correctamente.");
    } catch {
      toast.error("No se pudo exportar. Intente de nuevo.");
    }
  }, [
    activeTab,
    isContactTab,
    isProductTab,
    isClaimTab,
    appliedFilters.search,
    appliedFilters.company,
    appliedFilters.date,
    selectedIds,
  ]);

  const isLoading =
    (isContactTab && leadsContactQuery.isFetching) ||
    (isProductTab && leadsProductQuery.isFetching) ||
    (isClaimTab && leadsClaimQuery.isFetching);

  return {
    leadsList,
    totalEntries,
    totalPages,
    page,
    pageSize,
    filters,
    isLoading,
    activeTab,
    handleTabChange,
    handleFilterChange,
    handleClearFilters,
    handleSearch,
    handlePageChange,
    handlePageSizeChange,
    handleViewDetail,
    handleDelete,
    selectedLead,
    handleCloseDetailModal,
    handleExport,
    selectedIds,
    handleSelectAll,
    handleSelectOne,
    tabConfigs,
    confirmDeleteOpen,
    handleConfirmDelete,
    handleCloseConfirmDelete,
  };
}

export type UseLeadsReturn = ReturnType<typeof useLeads>;
