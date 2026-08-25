"use client";

import {
  Box,
  Typography,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  InputAdornment,
} from "@mui/material";
import { CustomModal } from "modules/ui/CustomModal/CustomModal";
import React, { useState } from "react";
import { useInversionistasQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasQuery";
import { Inversionista } from "modules/gestion-emisiones/types/inversionistas.types";

interface AddInvestorModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (selectedInvestors: Inversionista[]) => void;
  moneda: "PEN" | "USD" | null;
}

export const AddInvestorModal = ({
  open,
  onClose,
  onAdd,
  moneda,
}: AddInvestorModalProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const {
    data: investors = [],
    isLoading,
    isError,
  } = useInversionistasQuery(searchTerm, {
    moneda: moneda ?? undefined,
    conCuentaActiva: true,
    enabled: open && Boolean(moneda),
  });

  const handleToggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleAdd = () => {
    const selected = investors.filter((inv) => selectedIds.includes(inv.id));
    onAdd(selected);
    onClose();
  };

  return (
    <CustomModal open={open} onClose={onClose} width="760px">
      <Box sx={{ p: "20px", position: "relative", width: "100%" }}>
        <Typography
          sx={{
            color: "#14205B",
            fontWeight: 700,
            fontSize: "20px",
            mb: "16px",
          }}
        >
          Agregar inversionista
        </Typography>

        <Typography
          sx={{
            color: "#667085",
            fontSize: "12px",
            fontWeight: 400,
            mb: "4px",
          }}
        >
          Selecciona inversionistas
        </Typography>

        <TextField
          fullWidth
          placeholder="Buscar por nombre, código de cliente o documento"
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
                    stroke="#98A2B3"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </InputAdornment>
            ),
            sx: {
              borderRadius: "10px",
              backgroundColor: "#FFFFFF",
              height: "44px",
              fontSize: "14px",
              "& fieldset": {
                borderColor: "#D0D5DD",
              },
              "&:hover fieldset": {
                borderColor: "#98A2B3",
              },
            },
          }}
          sx={{ mb: "16px" }}
        />

        <Box
          sx={{
            border: "1px solid #D0D5DD",
            borderRadius: "10px",
            maxHeight: "240px",
            overflowY: "auto",
            mb: "24px",
            backgroundColor: "#FFFFFF",
            width: "100%",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#D0D5DD",
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              background: "#98A2B3",
            },
          }}
        >
          <List sx={{ p: 0, width: "100%" }}>
            {isLoading && (
              <Typography
                sx={{ p: "16px", fontSize: "14px", color: "#667085" }}
              >
                Buscando inversionistas...
              </Typography>
            )}

            {!isLoading && isError && (
              <Typography
                sx={{ p: "16px", fontSize: "14px", color: "#D92D20" }}
              >
                No se pudo cargar el listado de inversionistas.
              </Typography>
            )}

            {!isLoading && !isError && investors.length === 0 && (
              <Typography
                sx={{ p: "16px", fontSize: "14px", color: "#667085" }}
              >
                No se encontraron resultados.
              </Typography>
            )}

            {!isLoading &&
              !isError &&
              investors.map((investor) => (
                <ListItem
                  key={investor.id}
                  sx={{
                    py: "4px",
                    px: "16px",
                    width: "100%",
                    "&:hover": {
                      backgroundColor: "#F9FAFB",
                    },
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={selectedIds.includes(investor.id)}
                        onChange={() => handleToggle(investor.id)}
                        icon={
                          <Box
                            sx={{
                              width: 18,
                              height: 18,
                              border: "1px solid #1164E7",
                              borderRadius: "4px",
                            }}
                          />
                        }
                        checkedIcon={
                          <Box
                            sx={{
                              width: 18,
                              height: 18,
                              backgroundColor: "#1164E7",
                              borderRadius: "4px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M20 6L9 17L4 12"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Box>
                        }
                        sx={{ p: "9px" }}
                      />
                    }
                    label={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          minWidth: 0,
                          width: "100%",
                        }}
                      >
                        <Typography
                          component="span"
                          sx={{
                            color: "#667085",
                            backgroundColor: "#F2F4F7",
                            borderRadius: "4px",
                            px: "7px",
                            py: "2px",
                            fontSize: "12px",
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                          }}
                        >
                          ID: {investor.ccli01}
                        </Typography>
                        <Typography
                          component="span"
                          sx={{
                            color: "#344054",
                            fontSize: "14px",
                            fontWeight: 400,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            minWidth: 0,
                          }}
                        >
                          {investor.name}
                        </Typography>
                        {investor.documento && (
                          <Typography
                            component="span"
                            sx={{
                              color: "#667085",
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                              flexShrink: 0,
                            }}
                          >
                            Documento: {investor.documento}
                          </Typography>
                        )}
                      </Box>
                    }
                    sx={{
                      width: "100%",
                      m: 0,
                      minWidth: 0,
                      "& .MuiFormControlLabel-label": {
                        flex: 1,
                        minWidth: 0,
                      },
                    }}
                  />
                </ListItem>
              ))}
          </List>
        </Box>

        <Box sx={{ display: "flex", gap: "16px", width: "100%" }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={onClose}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              height: "48px",
              color: "#1164E7",
              borderColor: "#1164E7",
              flex: 1,
              "&:hover": {
                borderColor: "#0D54C4",
                backgroundColor: "#F2F8FF",
              },
            }}
          >
            Cancelar
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={handleAdd}
            disabled={selectedIds.length === 0}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              height: "48px",
              backgroundColor: "#1164E7",
              boxShadow: "none",
              flex: 1,
              "&.Mui-disabled": {
                backgroundColor: "#B2CCFF",
                color: "#FFFFFF",
              },
              "&:hover": {
                backgroundColor: "#0D54C4",
                boxShadow: "none",
              },
            }}
          >
            Agregar
          </Button>
        </Box>
      </Box>
    </CustomModal>
  );
};
