"use client";

import { Box, Typography, Button, Select, MenuItem, Pagination as MuiPagination } from "@mui/material";
import { LEADS_PAGE_SIZE_OPTIONS } from "../../constants";

interface LeadsPaginationProps {
  pageSize: number;
  totalEntries: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

const SELECT_SX = {
  height: "40px",
  minWidth: "64px",
  "& fieldset": { borderRadius: "8px" },
  "& .MuiSelect-select": { py: 0.75, display: "flex", alignItems: "center" },
};

export const LeadsPagination = ({
  pageSize,
  totalEntries,
  currentPage = 1,
  onPageChange,
  onPageSizeChange,
}: LeadsPaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mt: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography sx={{ color: "#64748B", fontSize: "14px" }}>
          Mostrar
        </Typography>
        <Select
          size="small"
          value={pageSize}
          onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
          sx={SELECT_SX}
          variant="outlined"
          MenuProps={{
            PaperProps: { sx: { borderRadius: "8px", mt: 1 } },
          }}
        >
          {LEADS_PAGE_SIZE_OPTIONS.map((size) => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
        <Typography sx={{ color: "#64748B", fontSize: "14px" }}>
          de {totalEntries} entradas
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 1 }}>
        <MuiPagination 
           count={totalPages} 
           page={currentPage} 
           onChange={(_, page) => onPageChange?.(page)} 
           shape="rounded"
           variant="outlined"
           sx={{
             '& .MuiPaginationItem-root': {
                borderRadius: '8px',
                borderColor: '#E2E8F0',
                color: '#64748B',
                minWidth: '40px',
                height: '40px',
             },
             '& .Mui-selected': {
                backgroundColor: 'rgba(37, 99, 235, 0.08) !important',
                color: '#2563EB',
                fontWeight: 700,
                borderColor: 'transparent',
             }
           }}
        />
      </Box>
    </Box>
  );
};
