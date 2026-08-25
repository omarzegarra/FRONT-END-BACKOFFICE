"use client";

import { Box, Typography, Button, Breadcrumbs } from "@mui/material";
import { HomeNavIcon, ArrowDownIcon } from "@global/icons";
import Link from "next/link";
import type { PageHeaderProps } from "./interfaces/PageHeaderProps";

export const PageHeader = ({
  breadcrumbItems,
  pageTitle,
  action,
  actions,
  contentOnly = false,
  compact = false,
}: PageHeaderProps) => {
  const content = (
    <>
      <Breadcrumbs
        separator={
          <ArrowDownIcon
            sx={{
              fontSize: 16,
              color: "#1e293b",
              transform: "rotate(-90deg)",
            }}
          />
        }
        aria-label="breadcrumb"
        sx={{
          width: "100%",
          "& .MuiBreadcrumbs-li": { color: "#1e293b" },
          "& .MuiBreadcrumbs-ol": { justifyContent: "flex-start" },
        }}
        className="text-sm font-medium"
      >
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          const isHomeIcon =
            index === 0 &&
            (item.label === "Inicio" || item.label === "Panel Administrativo");
          const key = `${item.label}-${index}`;
          const itemContent = isHomeIcon ? (
            <HomeNavIcon sx={{ fontSize: 20, color: "#1e293b" }} aria-hidden />
          ) : (
            <Typography
              color="inherit"
              component="span"
              sx={{
                fontWeight: isLast ? 700 : 500,
                "&:hover": { textDecoration: isLast ? "none" : "underline" },
              }}
            >
              {item.label}
            </Typography>
          );

          if (item.href && !isLast) {
            return (
              <Link
                key={key}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {itemContent}
              </Link>
            );
          }
          return <Box key={key}>{itemContent}</Box>;
        })}
      </Breadcrumbs>

      <Box
        className="flex justify-between items-center"
        sx={{ width: "100%", flexWrap: "wrap", gap: 1 }}
      >
        <Typography variant="h5" className="!font-bold !text-slate-800">
          {pageTitle}
        </Typography>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          {(actions || (action ? [action] : [])).map((act, index) => (
            <Button
              key={`${act.label}-${index}`}
              variant={act.variant || "contained"}
              onClick={act.onClick}
              disabled={act.loading}
              aria-busy={act.loading}
              startIcon={!act.loading && act.icon}
              sx={{
                height: "50px",
                ...(act.buttonWidth != null && {
                  width: `${act.buttonWidth}px`,
                  minWidth: `${act.buttonWidth}px`,
                }),
                ...(act.variant === "outlined"
                  ? {
                      borderColor: "#2563EB",
                      color: "#2563EB",
                      "&:hover": {
                        borderColor: "#1d4ed8",
                        backgroundColor: "rgba(37, 99, 235, 0.04)",
                      },
                    }
                  : {
                      backgroundColor: "#2563EB",
                      color: "#fff",
                      "&:hover": {
                        backgroundColor: "#1d4ed8",
                      },
                    }),
                textTransform: "none",
                fontWeight: 350,
                borderRadius: "8px",
                padding: "9px 24px",
                boxShadow: "none",
              }}
            >
              {act.loading ? (act.loadingLabel ?? "Guardando...") : act.label}
            </Button>
          ))}
        </Box>
      </Box>
    </>
  );

  if (contentOnly) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {content}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        paddingTop: compact ? "6px" : "16px",
        paddingBottom: "16px",
        boxSizing: "border-box",
      }}
    >
      <Box
        className="bg-white rounded-xl shadow-sm flex flex-col gap-4"
        sx={{
          width: "100%",
          boxSizing: "border-box",
          padding: "24px",
          ...(compact && { paddingTop: "12px" }),
        }}
      >
        {content}
      </Box>
    </Box>
  );
};
