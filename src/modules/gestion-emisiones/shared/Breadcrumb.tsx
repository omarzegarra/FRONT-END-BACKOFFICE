"use client";

import { Fragment } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ArrowRightIcon } from "@global/icons";
import { HomeNavIcon } from "modules/global/icons/HomeNavIcon";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb = ({ items }: BreadcrumbProps) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      px: "10px",
      py: "10px",
      height: "40px",
      boxSizing: "border-box",
      overflowX: "auto",
      overflowY: "hidden",
      whiteSpace: "nowrap",
    }}
  >
    <Link
      href="/intranet/"
      style={{ display: "flex", alignItems: "center", marginRight: "10px" }}
    >
      <HomeNavIcon />
    </Link>

    {items.map((item, index) => {
      const isLast = index === items.length - 1;

      return (
        <Fragment key={`${item.label}-${index}`}>
          <ArrowRightIcon fill="#0C1438" />

          {item.href && !isLast ? (
            <Link
              href={item.href}
              style={{
                textDecoration: "none",
                color: "#0C1438",
                fontWeight: 500,
                margin: "0 10px",
              }}
            >
              {item.label}
            </Link>
          ) : (
            <Typography
              sx={{
                color: isLast ? "#667085" : "#0C1438",
                fontWeight: 500,
                mx: "10px",
              }}
            >
              {item.label}
            </Typography>
          )}
        </Fragment>
      );
    })}
  </Box>
);
