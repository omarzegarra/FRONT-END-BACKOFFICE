"use client";

import {
  Box,
  TextField,
  Select,
  MenuItem,
  Button,
  Typography,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/es";
import { LEADS_COMPANY_FILTER_ALL, LEADS_COMPANIES } from "../../constants";
import { CalendarInputIcon } from "@global/icons/CalendarInputIcon";
import { DownloadArrowIcon } from "@global/icons";
import { LIST_SECTION_STYLES } from "modules/corporate-website/constants";
import type { LeadsFilterProps } from "./interfaces/LeadsFilterProps";

dayjs.extend(customParseFormat);
dayjs.locale("es");

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export const LeadsFilter = ({
  currentTabId,
  filters,
  onFilterChange,
  onSearch,
  onExport,
  onClear,
}: LeadsFilterProps) => (
  <Box
    sx={{
      display: "flex",
      gap: 2,
      alignItems: "flex-end",
      flexWrap: "wrap",
    }}
  >
    <Box sx={{ flex: 1, minWidth: { xs: "100%", sm: "580px" } }}>
      <Typography className={LABEL_CLASS}>Buscar</Typography>
      <TextField
        placeholder={
          currentTabId === "leads-claim" ? "Digite email" : "Digite nombre"
        }
        fullWidth
        value={filters.search}
        onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        sx={LIST_SECTION_STYLES.textField}
      />
    </Box>

    {currentTabId === "leads-claim" ? (
      <Box
        sx={{
          flexBasis: { xs: "100%", sm: "280px" },
          flexGrow: 1,
          minWidth: { xs: "100%", sm: "280px" },
        }}
      >
        <Typography className={LABEL_CLASS}>Fecha:</Typography>
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
          <DatePicker
            value={
              filters.date && dayjs(filters.date, "DD/MM/YYYY").isValid()
                ? dayjs(filters.date, "DD/MM/YYYY")
                : null
            }
            onChange={(value: Dayjs | null) => {
              onFilterChange({
                ...filters,
                date: value ? value.format("DD/MM/YYYY") : "",
              });
            }}
            format="DD/MM/YYYY"
            slotProps={{
              textField: {
                placeholder: "dd/mm/aaaa",
                fullWidth: true,
                sx: {
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                    height: "50px",
                    "& fieldset": { borderRadius: "12px" },
                  },
                },
              },
              openPickerButton: {
                sx: { color: "#64748b" },
              },
            }}
            slots={{
              openPickerIcon: (props) => (
                <CalendarInputIcon {...props} fill="#64748b" />
              ),
            }}
          />
        </LocalizationProvider>
      </Box>
    ) : (
      <Box
        sx={{
          flexBasis: { xs: "100%", sm: "280px" },
          flexGrow: 1,
          minWidth: { xs: "100%", sm: "280px" },
        }}
      >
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
          <MenuItem value={LEADS_COMPANY_FILTER_ALL}>Todos</MenuItem>
          {LEADS_COMPANIES.map((company) => (
            <MenuItem key={company} value={company}>
              {company}
            </MenuItem>
          ))}
        </Select>
      </Box>
    )}

    <Button
      variant="contained"
      onClick={onSearch}
      fullWidth={false}
      sx={{
        ...LIST_SECTION_STYLES.filterButtonPrimary,
        flex: { xs: 1, sm: "0 0 auto" },
        width: { xs: "100%", sm: "auto" },
        minWidth: { xs: "100%", sm: "200px" },
        height: "50px",
      }}
    >
      Buscar
    </Button>

    <Button
      variant="outlined"
      startIcon={<DownloadArrowIcon sx={{ fontSize: "20px" }} />}
      onClick={onExport}
      fullWidth={false}
      sx={{
        ...LIST_SECTION_STYLES.filterButtonOutlined,
        flex: { xs: 1, sm: "0 0 auto" },
        width: { xs: "100%", sm: "auto" },
        minWidth: { xs: "100%", sm: "200px" },
        height: "50px",
      }}
    >
      Exportar
    </Button>

    {onClear && (
      <Button
        variant="outlined"
        onClick={onClear}
        fullWidth={false}
        sx={{
          ...LIST_SECTION_STYLES.filterButtonOutlined,
          flex: { xs: 1, sm: "0 0 auto" },
          width: { xs: "100%", sm: "auto" },
          minWidth: { xs: "100%", sm: "200px" },
          height: "50px",
        }}
      >
        Limpiar
      </Button>
    )}
  </Box>
);
