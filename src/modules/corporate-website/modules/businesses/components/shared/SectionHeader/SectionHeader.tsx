"use client";

import { Box, IconButton, Typography } from "@mui/material";
import { TrashIcon } from "@heroicons/react/24/outline";
import { ArrowDownIcon } from "@global/icons";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";

interface SectionHeaderProps {
  title: string;
  visible?: boolean;
  onVisibleChange?: (v: boolean) => void;
  isExpanded: boolean;
  onToggle: () => void;
  onDelete?: () => void;
}

export const SectionHeader = ({
  title,
  visible,
  onVisibleChange,
  isExpanded,
  onToggle,
  onDelete,
}: SectionHeaderProps) => (
  <Box
    onClick={onToggle}
    sx={{
      px: "24px",
      py: "16px",
      bgcolor: "#F3F7FC",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer",
      userSelect: "none",
    }}
  >
    <Typography sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}>
      {title}
    </Typography>
    <Box display="flex" alignItems="center" gap={2}>
      {onVisibleChange && visible !== undefined && (
        <Box display="flex" alignItems="center" gap={1} onClick={(e) => e.stopPropagation()}>
          <CustomSwitch
            checked={visible}
            onChange={(e) => onVisibleChange(e.target.checked)}
            color="primary"
            size="small"
          />
          <Typography
            sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#64748b" }}
          >
            Visible
          </Typography>
        </Box>
      )}
      {onDelete && (
        <IconButton
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="hover:bg-red-50"
          sx={{ color: "#EF4444" }}
        >
          <TrashIcon className="w-5 h-5" />
        </IconButton>
      )}
      <ArrowDownIcon
        sx={{
          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
          color: "#64748b",
          fontSize: 22,
          cursor: "pointer",
          transition: "transform 0.3s ease-in-out",
          ml: 2,
        }}
      />
    </Box>
  </Box>
);
