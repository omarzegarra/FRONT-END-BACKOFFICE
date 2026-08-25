"use client";

import { Box, Typography, Breadcrumbs } from "@mui/material";
import Link from "next/link";
import { SectionTabs } from "modules/corporate-website/shared/SectionTabs";
import { HomeNavIcon, ArrowDownIcon } from "@global/icons";
import type { ProductsSectionHeaderProps } from "./interfaces/ProductsSectionHeaderProps";

export const ProductsSectionHeader = ({
  tabConfigs,
  activeTabId,
  onTabChange,
}: ProductsSectionHeaderProps) => (
  <>
    <Box sx={{ backgroundColor: "#fff" }}>
      <SectionTabs
        tabs={tabConfigs.map((t) => ({ id: t.id, label: t.label }))}
        activeTabId={activeTabId}
        onTabChange={onTabChange}
        noHorizontalPadding
      />
    </Box>

    <Box
      sx={{
        mx: "20px",
        mt: "16px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 1px 4px 0 rgb(0 0 0 / 0.08)",
        padding: "12px 24px",
      }}
    >
      <Breadcrumbs
        separator={
          <ArrowDownIcon
            sx={{
              fontSize: 16,
              color: "#64748B",
              transform: "rotate(-90deg)",
            }}
          />
        }
        aria-label="breadcrumb"
        sx={{
          "& .MuiBreadcrumbs-li": { color: "#1e293b" },
          "& .MuiBreadcrumbs-ol": { justifyContent: "flex-start" },
        }}
        className="text-sm font-medium"
      >
        <Link
          href="/intranet/"
          style={{
            display: "flex",
            alignItems: "center",
            color: "#64748B",
            textDecoration: "none",
          }}
        >
          <HomeNavIcon sx={{ fontSize: 20, color: "#1e293b" }} aria-hidden />
        </Link>
        <Link
          href="/intranet/corporate-website"
          style={{
            color: "#1e293b",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Mantenimiento Web Coril
        </Link>
        <Typography component="span" sx={{ fontWeight: 600, color: "#1e293b" }}>
          Productos
        </Typography>
      </Breadcrumbs>
    </Box>

    <Box
      sx={{
        padding: "20px 24px 8px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "26px",
          lineHeight: 1.3,
          color: "#1e293b",
        }}
      >
        Seleccione una empresa
      </Typography>
    </Box>
  </>
);
