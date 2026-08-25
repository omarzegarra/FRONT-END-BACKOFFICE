"use client";

import { Box } from "@mui/material";
import {
  BUSINESS_PROFILE_TABS_BY_ABBREVIATION,
  BUSINESS_PROFILE_TABS,
} from "../../../constants";
import type { BusinessProfileTabsProps } from "./interfaces/BusinessProfileTabsProps";

const TAB_ACTIVE_BG = "#14205B";
const TAB_ACTIVE_BAR = "#2563EB";
const TAB_INACTIVE_COLOR = "#64748B";

export const BusinessProfileTabs = ({
  activeTab,
  onTabChange,
  abbreviation,
}: BusinessProfileTabsProps) => {
  const tabs =
    BUSINESS_PROFILE_TABS_BY_ABBREVIATION[abbreviation?.toLowerCase()] ??
    BUSINESS_PROFILE_TABS;

  return (
  <Box
    sx={{
      paddingLeft: "20px",
      paddingRight: "20px",
      borderBottom: "1px solid #E2E8F0",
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
      {tabs.map(({ id, label }) => {
        const isActive = activeTab === id;
        return (
          <Box
            key={id}
            onClick={() => onTabChange(id)}
            role="tab"
            aria-selected={isActive}
            sx={{
              textTransform: "none",
              fontWeight: 400,
              fontSize: { xs: "14px", sm: "15px" },
              height: "74px",
              minWidth: { xs: "140px", sm: "177px" },
              color: isActive ? "#FFFFFF" : TAB_INACTIVE_COLOR,
              backgroundColor: isActive ? TAB_ACTIVE_BG : "transparent",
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
                backgroundColor: isActive ? TAB_ACTIVE_BG : "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            {label}
            {isActive && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  backgroundColor: TAB_ACTIVE_BAR,
                }}
              />
            )}
          </Box>
        );
      })}
    </Box>
  </Box>
  );
};