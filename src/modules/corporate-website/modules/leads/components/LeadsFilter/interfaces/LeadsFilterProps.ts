import type { LeadFilters, LeadsTabId } from "../../../interfaces/Leads";

export interface LeadsFilterProps {
  currentTabId: LeadsTabId;
  filters: LeadFilters;
  onFilterChange: (filters: LeadFilters) => void;
  onSearch: () => void;
  onExport: () => void;
  onClear?: () => void;
}
