"use client";
import { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Switch,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { Control, useFormContext } from "react-hook-form";
import { SearchableSelect } from "modules/gestion-emisiones/shared/SearchableSelect";
import { useSeriesEmisorQuery } from "modules/gestion-emisiones/hooks/queries/useSeriesEmisorQuery";

interface Props {
  control: Control<any>;
}

export const NumberSerieSection = ({ control }: Props) => {
  const {
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();

  const [isNuevaSerie, setIsNuevaSerie] = useState<boolean>(true);
  const [searchSerie, setSearchSerie] = useState("");
  const [selectedSerie, setSelectedSerie] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  const tipoMoneda = watch("tipoMoneda");
  const emisor = watch("emisor");
  const tipoInstrumento = watch("tipoInstrumento");
  const serieEmisorWatch = watch("serieEmisor");
  const nuevaSerieEmisorWatch = watch("nuevaSerieEmisor");

  const monedaStr =
    tipoMoneda === "1" ? "SOL" : tipoMoneda === "2" ? "USD" : "";
  const monedaAnteriorRef = useRef(monedaStr);

  const {
    data: seriesEmisor = [],
    isFetching: isFetchingSeries,
    isSuccess: seriesEmisorCargadas,
  } = useSeriesEmisorQuery({
    moneda: monedaStr,
    cemi: emisor ?? "",
    sigla: tipoInstrumento ?? "",
    search: searchSerie,
    enabled: !isNuevaSerie && hydrated,
    initialCode: selectedSerie || undefined,
  });

  useEffect(() => {
    if (nuevaSerieEmisorWatch !== undefined) {
      setIsNuevaSerie(nuevaSerieEmisorWatch !== 0);
      if (!hydrated) setHydrated(true);
    }
  }, [nuevaSerieEmisorWatch]);

  useEffect(() => {
    if (
      serieEmisorWatch != null &&
      String(serieEmisorWatch) !== selectedSerie
    ) {
      setSelectedSerie(String(serieEmisorWatch));
    }
  }, [serieEmisorWatch]);

  useEffect(() => {
    const monedaAnterior = monedaAnteriorRef.current;
    monedaAnteriorRef.current = monedaStr;

    if (
      !monedaAnterior ||
      !monedaStr ||
      monedaAnterior === monedaStr ||
      isNuevaSerie
    ) {
      return;
    }
    setIsNuevaSerie(true);
    setSelectedSerie("");
    setValue("nuevaSerieEmisor", 1, { shouldDirty: true });
    setValue("serieEmisor", null, { shouldDirty: true });
  }, [isNuevaSerie, monedaStr, setValue]);

  useEffect(() => {
    if (!seriesEmisorCargadas || isNuevaSerie || !selectedSerie) return;

    const serieDisponible = (seriesEmisor as any[]).some(
      (serie) => serie.value === selectedSerie,
    );
    if (serieDisponible) return;
    setIsNuevaSerie(true);
    setSelectedSerie("");
    setValue("nuevaSerieEmisor", 1, { shouldDirty: true });
    setValue("serieEmisor", null, { shouldDirty: true });
  }, [
    isNuevaSerie,
    selectedSerie,
    seriesEmisor,
    seriesEmisorCargadas,
    setValue,
  ]);

  const handleSwitchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.checked;
    setIsNuevaSerie(newVal);
    setValue("nuevaSerieEmisor", newVal ? 1 : 0, { shouldDirty: true });
    if (newVal) {
      setValue("serieEmisor", null, { shouldDirty: true });
      setSelectedSerie("");
    }
  };

  const handleSerieChange = (val: string) => {
    setSelectedSerie(val);
    setValue("serieEmisor", parseInt(val, 10), { shouldDirty: true });
  };

  const camposPreviosFaltantes =
    !isNuevaSerie && (!monedaStr || !emisor || !tipoInstrumento);

  const serieLabel =
    (seriesEmisor as any[]).find((s) => s.value === selectedSerie)?.label ?? "";

  return (
    <Box
      sx={{
        backgroundColor: "transparent",
        border: "1px solid #D0D5DD",
        borderRadius: "10px",
        p: "24px",
        mb: "24px",
      }}
    >
      <Typography
        sx={{ color: "#14205B", fontWeight: 700, fontSize: "16px", mb: "24px" }}
      >
        Número de serie
      </Typography>

      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={4}>
          <FormControlLabel
            control={
              <Switch
                checked={isNuevaSerie}
                onChange={handleSwitchChange}
                color="primary"
              />
            }
            label={isNuevaSerie ? "Nueva serie" : "Serie existente"}
          />
        </Grid>

        {!isNuevaSerie && (
          <Grid item xs={12} md={4}>
            {camposPreviosFaltantes ? (
              <Typography sx={{ fontSize: "13px", color: "#888" }}>
                Primero selecciona moneda, emisor e instrumento.
              </Typography>
            ) : isFetchingSeries ? (
              <TextField
                disabled
                value={
                  selectedSerie
                    ? `Cargando serie ${selectedSerie}...`
                    : "Cargando series..."
                }
                placeholder="Número de serie"
                fullWidth
                variant="outlined"
                label="Número de serie"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    backgroundColor: "#F9FAFB",
                    height: "56px",
                    fontSize: "14px",
                    "& fieldset": { borderColor: "#D0D5DD" },
                  },
                  "& .MuiInputBase-input.Mui-disabled": {
                    WebkitTextFillColor: "#98A2B3",
                    fontSize: "14px",
                  },
                }}
              />
            ) : (
              <>
                <SearchableSelect
                  options={seriesEmisor}
                  value={selectedSerie}
                  onChange={handleSerieChange}
                  onSearch={setSearchSerie}
                  placeholder="Busca un número de serie"
                  isLoading={isFetchingSeries}
                />
                {seriesEmisor.length === 0 && selectedSerie && (
                  <Typography
                    sx={{ fontSize: "12px", color: "#888", mt: "4px" }}
                  >
                    No se encontró la serie {selectedSerie} en el listado.
                  </Typography>
                )}
              </>
            )}

            {errors.serieEmisor && (
              <Typography
                sx={{ fontSize: "12px", color: "#d32f2f", mt: "4px" }}
              >
                {errors.serieEmisor.message as string}
              </Typography>
            )}
          </Grid>
        )}
      </Grid>
    </Box>
  );
};
