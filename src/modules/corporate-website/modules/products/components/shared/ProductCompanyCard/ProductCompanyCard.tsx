"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import type { ProductCompanyCardProps } from "./interfaces/ProductCompanyCardProps";

const CARD_WIDTH = 280;
const CARD_BG = "#FFFFFF";
const CARD_RADIUS = "16px";

const ZONE_LOGO_HEIGHT = 130;
const ZONE_TITLE_HEIGHT = 90;
const ZONE_BAR_HEIGHT = 52;

const LOGO_WIDTH = 190;
const LOGO_HEIGHT = 80;

const BAR_HEIGHT = 8;
const BAR_WIDTH = "75%";

export const ProductCompanyCard = ({
  company,
  isActive,
  onClick,
}: ProductCompanyCardProps) => (
  <Box
    onClick={onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    sx={{
      width: CARD_WIDTH,
      minWidth: CARD_WIDTH,
      maxWidth: CARD_WIDTH,
      backgroundColor: CARD_BG,
      borderRadius: CARD_RADIUS,
      boxShadow: "0 2px 8px 0 rgb(0 0 0 / 0.08), 0 1px 3px 0 rgb(0 0 0 / 0.05)",
      border: "1px solid rgb(0 0 0 / 0.07)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      cursor: "pointer",
      transition: "box-shadow 0.2s ease, transform 0.2s ease",
      "&:hover": {
        boxShadow:
          "0 10px 28px -4px rgb(0 0 0 / 0.13), 0 4px 10px -2px rgb(0 0 0 / 0.08)",
        transform: "translateY(-3px)",
      },
    }}
  >
    <Box
      sx={{
        height: ZONE_LOGO_HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        pt: 1,
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: LOGO_WIDTH,
          height: LOGO_HEIGHT,
          flexShrink: 0,
        }}
      >
        <Image
          src={company.logoSrc}
          alt={company.brandName}
          fill
          sizes={`${LOGO_WIDTH}px`}
          style={{ objectFit: "contain", objectPosition: "center" }}
        />
      </Box>
    </Box>

    <Box
      sx={{
        height: ZONE_TITLE_HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2.5,
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "18px",
          lineHeight: 1.4,
          color: "#1e293b",
          textAlign: "center",
        }}
      >
        {company.title}
      </Typography>
    </Box>

    <Box
      sx={{
        height: ZONE_BAR_HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          height: BAR_HEIGHT,
          width: BAR_WIDTH,
          borderRadius: "6px",
          backgroundColor: company.barColor,
        }}
      />
    </Box>
  </Box>
);
