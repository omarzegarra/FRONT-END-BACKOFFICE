import { Box } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageType } from "../interfaces";
import { PageHeader } from "../shared/PageHeader";
import { useCorporateWebsitePermissions } from "../hooks/useCorporateWebsitePermissions";

interface CorporateWebsiteHeaderProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  pageTitle: string;
  onSave: () => void;
  isLoading: boolean;
  showSaveButton?: boolean;
  customAction?: { label: string; onClick: () => void };
}

const PAGE_LABELS: Record<PageType, string> = {
  home: "Inicio",
  "about-us": "Nosotros",
  businesses: "Empresas",
  news: "Noticias",
  legal: "Legal",
  configuration: "Configuración",
  leads: "Contacto",
  products: "Productos",
};

export const CorporateWebsiteHeader = ({
  currentPage,
  onPageChange,
  pageTitle,
  onSave,
  isLoading,
  showSaveButton = true,
  customAction,
}: CorporateWebsiteHeaderProps) => {
  const pathname = usePathname();
  const { allowedPages } = useCorporateWebsitePermissions();

  return (
    <Box sx={{ width: "100%", margin: 0, padding: 0, marginTop: 0 }}>
      {allowedPages.length > 0 &&
        currentPage !== "legal" &&
        currentPage !== "configuration" &&
        currentPage !== "leads" &&
        !pathname.includes("/news/add") &&
        !pathname.includes("/news/edit") && (
          <Box
            sx={{
              paddingLeft: "20px",
              paddingRight: "20px",
              borderBottom: "1px solid #E2E8F0",
              position: "relative",
              marginTop: 0,
              marginBottom: 0,
              paddingTop: 0,
              paddingBottom: 0,
              backgroundColor: "white",
              borderLeft: "none",
              borderRight: "none",
              borderTop: "none",
              width: "100%",
              boxSizing: "border-box",
              overflowX: "auto",
              overflowY: "hidden",
              "&::-webkit-scrollbar": { height: 6 },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#CBD5E1",
                borderRadius: "8px",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                height: "74px",
                gap: 0,
                position: "relative",
                margin: 0,
                padding: 0,
                width: "max-content",
              }}
            >
              {allowedPages.map((page) => (
                <Link
                  key={page.pageType}
                  href={page.path}
                  onClick={() => onPageChange(page.pageType)}
                  style={{ textDecoration: "none" }}
                >
                  <Box
                    sx={{
                      textTransform: "none",
                      fontWeight: 400,
                      fontSize: { xs: "14px", sm: "15px" },
                      height: "74px",
                      minWidth: { xs: "140px", sm: "177px" },
                      color:
                        currentPage === page.pageType ? "#FFFFFF" : "#64748B",
                      backgroundColor:
                        currentPage === page.pageType
                          ? "#14205B"
                          : "transparent",
                      paddingX: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      whiteSpace: "nowrap",
                      textAlign: "center",
                      lineHeight: 1.2,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      position: "relative",
                      "&:hover": {
                        backgroundColor:
                          currentPage === page.pageType
                            ? "#14205B"
                            : "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    {PAGE_LABELS[page.pageType] || page.label}
                    {currentPage === page.pageType && (
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: "4px",
                          backgroundColor: "#2563EB",
                        }}
                      />
                    )}
                  </Box>
                </Link>
              ))}
            </Box>
          </Box>
        )}

      {currentPage !== "news" &&
        currentPage !== "legal" &&
        currentPage !== "configuration" &&
        currentPage !== "leads" && (
          <Box
            sx={{
              paddingLeft: "20px",
              paddingRight: "20px",
              boxSizing: "border-box",
            }}
          >
            <PageHeader
              breadcrumbItems={[
                { label: "Panel Administrativo", href: "/intranet/" },
                {
                  label: "Mantenimiento Web Coril",
                  href: "/intranet/corporate-website",
                },
                { label: pageTitle },
              ]}
              pageTitle={pageTitle}
              action={
                customAction
                  ? { ...customAction, loading: false }
                  : showSaveButton
                    ? {
                        label: "Guardar cambios",
                        onClick: onSave,
                        loading: isLoading,
                        loadingLabel: "Guardando...",
                      }
                    : undefined
              }
            />
          </Box>
        )}
    </Box>
  );
};
