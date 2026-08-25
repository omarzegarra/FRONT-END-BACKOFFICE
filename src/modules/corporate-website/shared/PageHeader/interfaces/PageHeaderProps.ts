export interface PageHeaderBreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderAction {
  label: string;
  onClick: () => void;
  loading?: boolean;
  loadingLabel?: string;
  buttonWidth?: number;
  icon?: React.ReactNode;
  variant?: "contained" | "outlined";
}

export interface PageHeaderProps {
  breadcrumbItems: PageHeaderBreadcrumbItem[];
  pageTitle: string;
  action?: PageHeaderAction;
  actions?: PageHeaderAction[];
  contentOnly?: boolean;
  compact?: boolean;
}
