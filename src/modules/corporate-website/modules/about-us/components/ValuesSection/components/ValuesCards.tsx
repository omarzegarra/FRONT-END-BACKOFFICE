import {
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useFieldArray, useFormContext, Controller } from "react-hook-form";
import { ImageArea } from "modules/corporate-website/shared/ImageArea/components/ImageArea";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { ValuesCardsProps } from "../interfaces/ValuesCardsProps";

const DEFAULT_VALUE_CARD = {
  isVisible: false,
  icon: null,
  title: "",
  description: "",
};

const ValuesCards = ({
  control,
  name,
  onUpload,
  onDelete,
}: ValuesCardsProps) => {
  const { fields, move, remove, append } = useFieldArray({
    control,
    name: name,
  });

  const {
    register,
    formState: { errors },
  } = useFormContext<any>();
  const errs = errors as any;

  const handleAdd = () => {
    append(DEFAULT_VALUE_CARD);
  };

  return (
    <Box className="flex flex-col gap-4">
      <Box className="flex justify-between items-center flex-wrap gap-2">
        <Typography
          className="text-base font-bold text-slate-800"
          sx={{ fontWeight: 450 }}
        >
          Cards de valores
        </Typography>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={handleAdd}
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

      {fields.map((field, index) => {
        return (
          <Box
            key={field.id}
            className="border border-slate-200 rounded-xl p-6 flex flex-col gap-6 bg-white shadow-sm"
          >
            <Box className="flex justify-between items-center">
              <Box className="flex items-center gap-2">
                <Controller
                  name={`${name}.${index}.isVisible`}
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          {...field}
                          checked={field.value}
                          size="small"
                          sx={{
                            color: "#2563EB",
                            "&.Mui-checked": { color: "#2563EB" },
                          }}
                        />
                      }
                      label={
                        <Typography className="text-sm font-bold text-slate-700">
                          ¿Mostrar?
                        </Typography>
                      }
                    />
                  )}
                />
              </Box>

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

            <Box sx={{ width: "100%", maxWidth: "150px" }}>
              <ImageArea
                label="Ícono"
                name={`${name}.${index}.icon`}
                control={control}
                emptyTitle="Arrastra o sube el ícono"
                emptySubtitle="Aceptamos .gif, .jpg y .png"
                width="100%"
                height={150}
                onUpload={onUpload}
                onDelete={onDelete}
              />
            </Box>

            <Box>
              <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                Título
              </Typography>
              <TextField
                {...register(`${name}.${index}.title`)}
                fullWidth
                variant="outlined"
                placeholder="Título"
                error={!!errs?.aboutUs?.valuesSection?.values?.[index]?.title}
                helperText={
                  errs?.aboutUs?.valuesSection?.values?.[index]?.title?.message
                }
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                  },
                }}
              />
            </Box>

            <Box>
              <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
                Descripción
              </Typography>
              <TextField
                {...register(`${name}.${index}.description`)}
                fullWidth
                multiline
                rows={2}
                variant="outlined"
                placeholder="Descripción"
                error={
                  !!errs?.aboutUs?.valuesSection?.values?.[index]?.description
                }
                helperText={
                  errs?.aboutUs?.valuesSection?.values?.[index]?.description
                    ?.message
                }
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    backgroundColor: "white",
                  },
                }}
              />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default ValuesCards;
