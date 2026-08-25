import React from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Autocomplete,
  TextField,
  IconButton,
  createFilterOptions,
} from "@mui/material";
import { CloseIcon } from "@global/icons/CloseIcon";
import { CurrencyFilterSwitch } from "modules/gestion-emisiones/shared/CurrencyFilterSwitch";
import { FilterPills } from "modules/gestion-emisiones/shared/FilterPills";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { InversionistasPosicion } from "modules/gestion-emisiones/types/inversionistasPosicion.types";

interface InvestorSearchProps {
  currency: "PEN" | "USD";
  setCurrency: (val: "PEN" | "USD") => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isSearching?: boolean;
  selectedInvestor: InversionistasPosicion | null;
  filteredInvestors: InversionistasPosicion[];
  handleSelectInvestor: (investor: InversionistasPosicion) => void;
  handleClear: () => void;
  formatCurrency: (amount: number) => string;
  esta01Filter?: "" | "1" | "0";
  setEsta01Filter?: (val: "" | "1" | "0") => void;
}

const ESTADO_FILTER_OPTIONS: { label: string; value: "" | "1" | "0" }[] = [
  { label: "Todos", value: "" },
  { label: "Solo aprobados", value: "1" },
  { label: "Pendientes", value: "0" },
];

const filterOptions = createFilterOptions<InversionistasPosicion>({
  stringify: (option) =>
    `${option.id} ${option.name} ${option.documento || ""}`,
});

export const InvestorSearch = ({
  currency,
  setCurrency,
  selectedInvestor,
  filteredInvestors,
  handleSelectInvestor,
  handleClear,
  formatCurrency,
  searchTerm,
  setSearchTerm,
  isSearching = false,
  esta01Filter = "",
  setEsta01Filter,
}: InvestorSearchProps) => {
  return (
    <Card
      sx={{
        borderRadius: "10px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        border: "none",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        mb: "24px",
      }}
    >
      <Breadcrumb
        items={[
          {
            label: "Gestión de Emisiones",
            href: "/intranet/gestion-emisiones",
          },
          {
            label: "Inversionista",
            href: selectedInvestor
              ? "/intranet/gestion-emisiones/inversionista"
              : undefined,
          },
          ...(selectedInvestor
            ? [{ label: `ID: ${selectedInvestor.id}` }]
            : []),
        ]}
      />

      <CardContent sx={{ p: "16px 20px 24px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: "8px",
          }}
        >
          <Box>
            <Typography
              variant="h3"
              sx={{ color: "#14205B", fontWeight: 700, fontSize: "32px" }}
            >
              Posición Inversionista
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#667085", fontSize: "18px", mt: "4px" }}
            >
              Gestiona y visualiza las carteras de inversión
            </Typography>
          </Box>

          <CurrencyFilterSwitch value={currency} onChange={setCurrency} />
        </Box>

        <FilterPills
          label="Estado:"
          options={ESTADO_FILTER_OPTIONS}
          value={esta01Filter}
          onChange={(value) => setEsta01Filter?.(value)}
          sx={{ mt: "16px", mb: "12px" }}
        />

        <Box sx={{ mt: "8px" }}>
          <Typography
            sx={{
              mb: "8px",
              fontSize: "14px",
              fontWeight: 500,
              color: "#667085",
            }}
          >
            Seleccione un inversionista
          </Typography>
          <Autocomplete
            options={filteredInvestors}
            filterOptions={filterOptions}
            loading={isSearching}
            loadingText="Buscando inversionistas..."
            inputValue={searchTerm}
            onInputChange={(_, value, reason) => {
              if (reason === "input" || reason === "clear") {
                setSearchTerm(value);
              }
            }}
            getOptionLabel={(option) =>
              `${option.name} - ${formatCurrency(option.totalValorNominal)} (ID:${option.id})`
            }
            value={selectedInvestor}
            onChange={(_, newValue) => {
              if (newValue) {
                setSearchTerm(newValue.name);
                handleSelectInvestor(newValue);
              } else {
                handleClear();
              }
            }}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            ListboxProps={{ style: { maxHeight: "280px", padding: "0px" } }}
            slotProps={{
              paper: {
                sx: {
                  mt: "2px",
                  borderRadius: "10px",
                  border: "1px solid #D0D5DD",
                  boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
                  overflow: "hidden",
                },
              },
            }}
            renderOption={(props, option, { index }) => {
              const { key, ...optionProps } = props;

              return (
                <Box
                  key={key}
                  component="li"
                  {...optionProps}
                  sx={{
                    py: "9px",
                    px: "16px",
                    fontSize: "13px",
                    color: "#344054",
                    backgroundColor: index === 0 ? "#F9FAFB" : "transparent",
                    borderBottom: "1px solid #F2F4F7",
                    cursor: "pointer",
                    transition: "background-color 0.12s",
                    "&:hover": {
                      backgroundColor: "#F2F4F7 !important",
                    },
                    "&:last-child": {
                      borderBottom: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        overflow: "hidden",
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 400,
                          fontSize: "12px",
                          color: "#667085",
                          backgroundColor: "#F2F4F7",
                          px: 0.75,
                          py: 0.2,
                          borderRadius: "4px",
                          flexShrink: 0,
                        }}
                      >
                        ID:{option.id}
                      </Typography>
                      <Typography
                        component="span"
                        sx={{
                          fontWeight: 400,
                          fontSize: "13px",
                          color: "#344054",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {option.name}
                      </Typography>
                      {option.documento && (
                        <Typography
                          component="span"
                          sx={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#667085",
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                          }}
                        >
                          Doc: {option.documento}
                        </Typography>
                      )}
                    </Box>
                    <Typography
                      component="span"
                      sx={{
                        fontWeight: 500,
                        fontSize: "13px",
                        color: "#1164E7",
                        flexShrink: 0,
                      }}
                    >
                      {formatCurrency(option.totalValorNominal)}
                    </Typography>
                  </Box>
                </Box>
              );
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Busca por nombre, código de cliente o RUC..."
                variant="outlined"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: selectedInvestor ? (
                    <IconButton
                      onClick={handleClear}
                      size="small"
                      sx={{ color: "#98A2B3", "&:hover": { color: "#14205B" } }}
                    >
                      <CloseIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  ) : (
                    params.InputProps.endAdornment
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    backgroundColor: "#FFFFFF",
                    height: "52px",
                    fontSize: "14px",
                    "& fieldset": {
                      borderColor: "#D0D5DD",
                      borderWidth: "1px",
                    },
                    "&:hover fieldset": { borderColor: "#1164E7" },
                    "&.Mui-focused fieldset": {
                      borderColor: "#1164E7",
                      borderWidth: "1.5px",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    fontSize: "14px",
                    color: "#1D2939",
                    "&::placeholder": { color: "#98A2B3", opacity: 1 },
                  },
                }}
              />
            )}
            noOptionsText={
              <Typography
                sx={{
                  py: 1,
                  fontSize: "14px",
                  color: "#667085",
                  textAlign: "center",
                }}
              >
                No se encontraron inversionistas
              </Typography>
            }
          />
        </Box>
      </CardContent>
    </Card>
  );
};
