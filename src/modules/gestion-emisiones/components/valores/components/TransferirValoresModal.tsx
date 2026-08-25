"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Autocomplete,
  TextField,
  CircularProgress,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { ArrowRightIcon, WarningIcon } from "@global/icons";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CloseIcon } from "@global/icons/CloseIcon";
import { useInversionistasQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasQuery";

interface TransferirValoresModalProps {
  open: boolean;
  onClose: () => void;
  onTransfer: (fromId: string, toId: string, quantity: number) => void;
  investors: any[];
  isTransferring: boolean;
  moneda: "PEN" | "USD" | null;
}

interface FormValues {
  fromInvestorId: string;
  toInvestorId: string;
  quantity: string | number;
}

const NEW_INVESTOR_OPTION = "__buscar_inversionista__";

export const TransferirValoresModal = ({
  open,
  onClose,
  onTransfer,
  investors,
  isTransferring,
  moneda,
}: TransferirValoresModalProps) => {
  const { control, handleSubmit, watch, reset } = useForm<FormValues>({
    defaultValues: {
      fromInvestorId: "",
      toInvestorId: "",
      quantity: "",
    },
  });

  const fromInvestorId = watch("fromInvestorId");
  const toInvestorId = watch("toInvestorId");
  const quantity = watch("quantity");

  const isNewInvestorMode = toInvestorId === NEW_INVESTOR_OPTION;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNewInvestor, setSelectedNewInvestor] = useState<{
    id: string;
    ccli01: string;
    name: string;
  } | null>(null);

  const { data: inversionistasHabilitados = [] } = useInversionistasQuery(
    undefined,
    {
      moneda: moneda ?? undefined,
      conCuentaActiva: true,
      enabled: open && Boolean(moneda),
    },
  );
  const { data: searchResults = [], isLoading: isSearching } =
    useInversionistasQuery(searchTerm, {
      moneda: moneda ?? undefined,
      conCuentaActiva: true,
      enabled: open && isNewInvestorMode && Boolean(moneda),
    });

  const codigosInversionistasHabilitados = new Set(
    inversionistasHabilitados.map((inversionista) => inversionista.ccli01),
  );
  const inversoresConCuentaHabilitada = investors.filter((inversionista) =>
    codigosInversionistasHabilitados.has(String(inversionista.id)),
  );

  const selectedFrom = investors.find((inv) => inv.id === fromInvestorId);
  const maxAvailable = selectedFrom ? selectedFrom.quantity : 0;

  useEffect(() => {
    if (!open) {
      reset();
      setSearchTerm("");
      setSelectedNewInvestor(null);
    }
  }, [open, reset]);

  useEffect(() => {
    setSelectedNewInvestor(null);
    setSearchTerm("");
  }, [fromInvestorId]);

  const finalToId = isNewInvestorMode
    ? (selectedNewInvestor?.ccli01 ?? "")
    : toInvestorId;

  const onSubmit = (data: FormValues) => {
    onTransfer(data.fromInvestorId, finalToId, Number(data.quantity));
  };

  const isTransferringAll =
    Number(quantity) === maxAvailable && maxAvailable > 0;
  const isExceedingMax = Number(quantity) > maxAvailable;

  const fromOptions = inversoresConCuentaHabilitada.map((inv) => ({
    value: inv.id,
    label: `${inv.name}(${inv.quantity} valor${inv.quantity !== 1 ? "es" : ""})`,
  }));

  const originCode = String(fromInvestorId ?? selectedFrom?.id ?? "")
    .split("-")[0]
    .trim();

  const toOptions = [
    ...inversoresConCuentaHabilitada
      .filter((inv) => String(inv.id).split("-")[0].trim() !== originCode)
      .map((inv) => ({ value: inv.id, label: inv.name })),
    { value: NEW_INVESTOR_OPTION, label: "+ Buscar inversionista" },
  ];

  const searchOptions = searchResults.filter((inv: any) => {
    if (!originCode) return true;
    const invCcli = String(inv.ccli01 ?? "").trim();
    const invIdCode = String(inv.id ?? "")
      .split("-")[0]
      .trim();
    return invCcli !== originCode && invIdCode !== originCode;
  });

  const isFormValid =
    fromInvestorId !== "" &&
    finalToId !== "" &&
    Number(quantity) > 0 &&
    !isExceedingMax;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          width: "100%",
          maxWidth: "680px",
          p: "12px",
        },
      }}
    >
      <DialogTitle sx={{ p: "24px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ color: "#14205B", fontWeight: 700, fontSize: "20px" }}
          >
            Transferir valores
          </Typography>
          <IconButton onClick={onClose} sx={{ color: "#667085" }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: "0 24px 24px 24px" }}>
        <Grid
          container
          spacing={2}
          sx={{
            mb: isNewInvestorMode ? "16px" : "24px",
            alignItems: "flex-start",
          }}
        >
          <Grid item xs={5.4}>
            <CustomSelectForms
              name="fromInvestorId"
              control={control}
              label="Desde"
              options={fromOptions}
              width="100%"
              height="52px"
            />
          </Grid>

          <Grid
            item
            xs={1.2}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: "36px",
            }}
          >
            <ArrowRightIcon sx={{ color: "#667085" }} />
          </Grid>

          <Grid item xs={5.4}>
            <CustomSelectForms
              name="toInvestorId"
              control={control}
              label="Hasta"
              options={toOptions}
              width="100%"
              height="52px"
            />
          </Grid>
        </Grid>

        {isNewInvestorMode && (
          <Box sx={{ mb: "24px" }}>
            <Typography
              sx={{
                color: "#344054",
                fontSize: "13px",
                fontWeight: 500,
                mb: "6px",
              }}
            >
              Inversionista
            </Typography>
            <Autocomplete
              options={searchOptions}
              loading={isSearching}
              value={selectedNewInvestor}
              getOptionLabel={(option: any) =>
                option
                  ? option.ccli01
                    ? `${option.ccli01} - ${option.name}`
                    : option.name
                  : ""
              }
              getOptionKey={(option: any) => option.id}
              isOptionEqualToValue={(option: any, value: any) =>
                option.id === value.id
              }
              ListboxProps={{ style: { maxHeight: "280px", padding: "0px" } }}
              onChange={(_, newValue) => setSelectedNewInvestor(newValue)}
              onInputChange={(_, newInputValue) => setSearchTerm(newInputValue)}
              noOptionsText={
                searchTerm
                  ? "No se encontraron resultados"
                  : "Escribe para buscar por código o nombre"
              }
              renderOption={(props, option: any, { index }) => {
                const { key, ...otherProps } = props as any;
                return (
                  <Box
                    component="li"
                    key={key || option.id}
                    {...otherProps}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      py: "9px",
                      px: "16px",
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
                      ID: {option.ccli01}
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
                      {option.name}
                    </Typography>
                    {option.documento ? (
                      <Typography
                        component="span"
                        sx={{
                          color: "#667085",
                          fontSize: "12px",
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                        }}
                      >
                        Documento: {option.documento}
                      </Typography>
                    ) : null}
                  </Box>
                );
              }}
              slotProps={{
                paper: {
                  sx: {
                    borderRadius: "10px",
                    mt: "2px",
                    border: "1px solid #D0D5DD",
                    boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
                    overflow: "hidden",
                  },
                },
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Buscar por nombre, código de cliente o documento"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      height: "52px",
                      backgroundColor: "#FFFFFF",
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
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {isSearching ? (
                          <CircularProgress color="inherit" size={16} />
                        ) : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
            />
          </Box>
        )}

        <Box sx={{ mb: "4px" }}>
          <CustomInput
            name="quantity"
            control={control}
            label="Cantidad de valores a transferir"
            placeholder="Ej: 3"
            type="number"
            width="100%"
            height="52px"
            hasValidation={isExceedingMax}
            errorMessage=""
          />
        </Box>

        <Box sx={{ height: "20px", mb: "16px", mt: "4px" }}>
          {isExceedingMax ? (
            <Typography sx={{ color: "#F04438", fontSize: "12px" }}>
              El valor debe ser inferior o igual a {maxAvailable}
            </Typography>
          ) : (
            <Typography sx={{ color: "#667085", fontSize: "12px" }}>
              Máximo disponible: {maxAvailable} valor
              {maxAvailable !== 1 ? "es" : ""}
            </Typography>
          )}
        </Box>

        {isTransferringAll && (
          <Box
            sx={{
              backgroundColor: "#FFF9E6",
              border: "1px solid #FFD43B",
              borderRadius: "8px",
              p: "12px 16px",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
            }}
          >
            <WarningIcon
              sx={{ color: "#FFD43B", fontSize: "20px", mt: "2px" }}
            />
            <Typography
              sx={{ color: "#856404", fontSize: "13px", fontWeight: 500 }}
            >
              Al transferir todos los valores, &quot;{selectedFrom?.name}&quot;
              saldrá automáticamente de esta emisión
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: "0 24px 24px 24px", gap: "12px" }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={onClose}
          sx={{
            textTransform: "none",
            borderRadius: "10px",
            fontWeight: 600,
            height: "48px",
            color: "#1164E7",
            borderColor: "#1164E7",
          }}
        >
          Cancelar
        </Button>
        <Button
          fullWidth
          variant="contained"
          disabled={!isFormValid || isTransferring}
          onClick={handleSubmit(onSubmit)}
          sx={{
            textTransform: "none",
            borderRadius: "10px",
            fontWeight: 600,
            height: "48px",
            backgroundColor: "#1164E7",
            boxShadow: "none",
            "&:hover": { backgroundColor: "#0D54C4" },
            "&.Mui-disabled": {
              backgroundColor: "#B2CCFF",
              color: "#FFFFFF",
            },
          }}
        >
          {isTransferring ? "Transfiriendo..." : "Transferir valores"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
