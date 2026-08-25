import {
  Box,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  IconButton,
  Button,
} from "@mui/material";
import { Controller, useFieldArray } from "react-hook-form";
import { FeaturedNewsInputsProps } from "../interfaces/FeaturedNewsInputsProps";
import { ImageArea } from "../../../../../shared/ImageArea";
import { ColorPicker } from "../../../../../shared/ColorPicker";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

export const FeaturedNewsInputs = ({
  control,
  titleName,
  buttonTextName,
  buttonUrlName,
  newsName,
  onUpload,
  onDelete,
}: FeaturedNewsInputsProps) => {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: newsName,
  });

  const handleAddNews = () => {
    append({
      id: `news-${crypto.randomUUID()}`,
      isVisible: true,
      abbreviation: "",
      name: "",
      color: "",
      url: "",
      image: null,
      description: "",
    });
  };

  return (
    <Box className="flex flex-col gap-6">
      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Título
        </Typography>
        <Controller
          name={titleName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="Título"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Nombre de botón
        </Typography>
        <Controller
          name={buttonTextName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="Nombre del botón"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          URL de botón
        </Typography>
        <Controller
          name={buttonUrlName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              placeholder="https://www.grupocoril.com"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 1,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Typography sx={{ fontWeight: 600, color: "#14205B" }}>
          Configurar noticias destacadas
        </Typography>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={handleAddNews}
          sx={{
            textTransform: "none",
            fontWeight: 450,
            fontSize: "0.875rem",
            borderRadius: "8px",
            padding: "6px 20px",
            borderColor: "#2563EB",
            color: "#2563EB",
            backgroundColor: "transparent",
            "&:hover": {
              borderColor: "#1d4ed8",
              backgroundColor: "rgba(37, 99, 235, 0.04)",
            },
          }}
        >
          + Agregar
        </Button>
      </Box>

      <Box className="flex flex-col gap-6">
        {fields.map((field, index) => {
          const itemBase = `${newsName}.${index}`;
          return (
            <Box
              key={field.id || index}
              sx={{
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{ fontWeight: 600, color: "#14205B", fontSize: "14px" }}
                >
                  Orden: {(index + 1).toString().padStart(2, "0")}
                </Typography>
                <Box className="flex gap-1">
                  <IconButton
                    size="small"
                    onClick={() => move(index, index - 1)}
                    disabled={index === 0}
                    className="hover:bg-slate-100"
                    sx={{ color: "#2563EB" }}
                  >
                    <ArrowUpIcon className="w-5 h-5" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => move(index, index + 1)}
                    disabled={index === fields.length - 1}
                    className="hover:bg-slate-100"
                    sx={{ color: "#2563EB" }}
                  >
                    <ArrowDownIcon className="w-5 h-5" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => remove(index)}
                    className="hover:bg-red-50"
                    sx={{ color: "#EF4444" }}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </IconButton>
                </Box>
              </Box>

              <Controller
                name={`${itemBase}.isVisible`}
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={!!field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        color="primary"
                      />
                    }
                    label={
                      <Typography
                        sx={{
                          fontSize: "14px",
                          color: "#1e293b",
                          fontWeight: 500,
                        }}
                      >
                        Mostrar noticia
                      </Typography>
                    }
                  />
                )}
              />

              <Box className="grid grid-cols-2 gap-4">
                <Box>
                  <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                    Abreviatura
                  </Typography>
                  <Controller
                    name={`${itemBase}.abbreviation`}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        value={field.value ?? ""}
                        fullWidth
                        variant="outlined"
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: "12px" },
                        }}
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                    Nombre de empresa
                  </Typography>
                  <Controller
                    name={`${itemBase}.name`}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        value={field.value ?? ""}
                        fullWidth
                        variant="outlined"
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: "12px" },
                        }}
                      />
                    )}
                  />
                </Box>
              </Box>

              <Box className="grid grid-cols-2 gap-4">
                <Box>
                  <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                    Color de card
                  </Typography>
                  <Controller
                    name={`${itemBase}.color`}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <ColorPicker
                        {...field}
                        value={field.value ?? ""}
                        fullWidth
                        variant="outlined"
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: "12px" },
                        }}
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                    URL de empresa
                  </Typography>
                  <Controller
                    name={`${itemBase}.url`}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        value={field.value ?? ""}
                        fullWidth
                        variant="outlined"
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: "12px" },
                        }}
                      />
                    )}
                  />
                </Box>
              </Box>

              <Box sx={{ width: "100%", maxWidth: "450px" }}>
                <ImageArea
                  label="Imagen"
                  name={`${itemBase}.image`}
                  control={control}
                  width="100%"
                  height={250}
                  onUpload={onUpload}
                  onDelete={onDelete}
                />
              </Box>

              <Box>
                <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                  Descripción
                </Typography>
                <Controller
                  name={`${itemBase}.description`}
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      value={field.value ?? ""}
                      fullWidth
                      multiline
                      rows={3}
                      variant="outlined"
                      error={!!error}
                      helperText={error?.message}
                      sx={{
                        "& .MuiOutlinedInput-root": { borderRadius: "12px" },
                      }}
                    />
                  )}
                />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
