"use client";

import {
  Box,
  TextField,
  Select,
  MenuItem,
  Button,
  Typography,
} from "@mui/material";
import type { NewsFilters } from "modules/corporate-website/modules/news/interfaces/News";
import {
  NEWS_COMPANY_FILTER_ALL,
  NEWS_COMPANIES,
} from "modules/corporate-website/modules/news/constants";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";

interface NewsFilterProps {
  filters: NewsFilters;
  onFilterChange: (filters: NewsFilters) => void;
  onClear?: () => void;
  onSearch: () => void;
}

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export const NewsFilter = ({
  filters,
  onFilterChange,
  onClear,
  onSearch,
}: NewsFilterProps) => (
  <Box
    sx={{
      display: "flex",
      gap: 2,
      alignItems: "flex-end",
      flexWrap: "wrap",
      width: "100%",
    }}
  >
    <Box sx={{ flex: 1.5, minWidth: "280px" }}>
      <Typography className={LABEL_CLASS}>Buscar</Typography>
      <TextField
        placeholder="Digite título"
        fullWidth
        value={filters.search}
        onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        sx={LIST_SECTION_STYLES.textField}
      />
    </Box>

    <Box sx={{ flex: 1, minWidth: "200px" }}>
      <Typography className={LABEL_CLASS}>Empresa</Typography>
      <Select
        fullWidth
        variant="outlined"
        value={filters.company}
        onChange={(e) =>
          onFilterChange({ ...filters, company: e.target.value as string })
        }
        sx={LIST_SECTION_STYLES.select}
        displayEmpty
        MenuProps={{
          PaperProps: { sx: { borderRadius: "12px", mt: 1.5 } },
        }}
      >
        <MenuItem value={NEWS_COMPANY_FILTER_ALL}>Todos</MenuItem>
        {NEWS_COMPANIES.map((company) => (
          <MenuItem key={company} value={company}>
            {company}
          </MenuItem>
        ))}
      </Select>
    </Box>

    <Button
      variant="contained"
      onClick={onSearch}
      sx={{
        ...LIST_SECTION_STYLES.filterButtonPrimary,
        width: "200px",
        minWidth: "200px",
      }}
    >
      Buscar
    </Button>

    {onClear && (
      <Button
        variant="outlined"
        onClick={onClear}
        sx={{
          ...LIST_SECTION_STYLES.filterButtonOutlined,
          width: "200px",
          minWidth: "200px",
        }}
      >
        Limpiar
      </Button>
    )}
  </Box>
);
