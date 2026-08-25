"use client";

import { Box, TableCell, TableRow, Typography, IconButton } from "@mui/material";
import { EditPencilIcon } from "@global/icons";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { BusinessesTableRowProps } from "../interfaces/BusinessesTableRowProps";

export const BusinessesTableRow = ({
  business,
  imageErrors,
  onTogglePublished,
  onEdit,
  setImageError,
}: BusinessesTableRowProps) => (
  <TableRow
    sx={{
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #E2E8F0",
      height: "72px",
      "& .MuiTableCell-root": {
        padding: "14px 16px",
        verticalAlign: "middle",
        backgroundColor: "inherit",
      },
    }}
  >
    <TableCell sx={{ borderBottom: "none" }}>
      <Typography
        sx={{
          color: "#2563EB",
          textDecoration: "underline",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 400,
          lineHeight: 1.2,
          margin: 0,
          "&:hover": { color: "#1d4ed8" },
        }}
      >
        {business.name}
      </Typography>
    </TableCell>

    <TableCell sx={{ borderBottom: "none" }}>
      <Typography
        sx={{
          color: "#1e293b",
          fontSize: "14px",
          fontWeight: 400,
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {business.abbreviation}
      </Typography>
    </TableCell>

    <TableCell sx={{ borderBottom: "none", textAlign: "center", "& > div": { minHeight: 0 } }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0 }}>
        <Box
          sx={{
            position: "relative",
            width: 120,
            height: 31,
            minWidth: 120,
            minHeight: 31,
            maxWidth: 120,
            maxHeight: 31,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={business.logo}
            alt={business.name}
            onError={() => setImageError(business.id, true)}
            onLoad={() => setImageError(business.id, false)}
            sx={{
              maxWidth: "100%",
              maxHeight: "100%",
              width: "auto",
              height: "auto",
              objectFit: "contain",
              objectPosition: "center",
              display: imageErrors[business.id] ? "none" : "block",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "4px",
              backgroundColor: "#14205B",
              display: imageErrors[business.id] ? "flex" : "none",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            C
          </Box>
        </Box>
      </Box>
    </TableCell>

    <TableCell sx={{ borderBottom: "none", textAlign: "center" }}>
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "80px",
          height: "32px",
          backgroundColor: business.color,
          borderRadius: "9999px",
          color:
            business.color === "#D71344"
              ? "white"
              : ["#F6921E", "#6CBD45", "#009DCC"].includes(business.color)
                ? "black"
                : "white",
          fontSize: "12px",
          fontWeight: 500,
        }}
      >
        {business.color}
      </Box>
    </TableCell>

    <TableCell sx={{ borderBottom: "none", textAlign: "center" }}>
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CustomSwitch
          checked={business.published}
          onChange={() => onTogglePublished(business.id)}
        />
      </Box>
    </TableCell>

    <TableCell sx={{ borderBottom: "none", textAlign: "center" }}>
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: "44px",
          minHeight: "36px",
          backgroundColor: "white",
          border: "1px solid #14205B",
          borderRadius: "6px",
          padding: "10px 16px",
        }}
      >
        <Typography sx={{ fontSize: "14px", fontWeight: 500, color: "#1e293b" }}>
          {business.order}
        </Typography>
      </Box>
    </TableCell>

    <TableCell sx={{ borderBottom: "none", textAlign: "center" }}>
      <IconButton
        onClick={() => onEdit(business.id, business.abbreviation)}
        sx={{
          color: "#2563EB",
          padding: "8px",
          "&:hover": { backgroundColor: "#EFF6FF" },
        }}
      >
        <EditPencilIcon sx={{ fontSize: "20px" }} />
      </IconButton>
    </TableCell>
  </TableRow>
);
