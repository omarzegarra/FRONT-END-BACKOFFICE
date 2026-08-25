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
import { PdfFileArea } from "modules/corporate-website/shared/PdfFileArea";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { ExecutivesMembersProps } from "../interfaces/ExecutivesMembersProps";

const DEFAULT_MEMBER = {
  isVisible: false,
  name: "",
  position: "",
  photo: null,
  pdfFile: null,
};

const ExecutivesMembers = ({
  control,
  name,
  onUpload,
  onDelete,
  onPdfUpload,
  onPdfDelete,
}: ExecutivesMembersProps) => {
  const { fields, move, remove, append } = useFieldArray({
    control,
    name,
  });

  const {
    register,
    formState: { errors },
  } = useFormContext<any>();
  const errs = errors as any;

  const handleAddMember = () => {
    append(DEFAULT_MEMBER);
  };

  return (
    <Box className="flex flex-col gap-4">
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
      >
        <Typography
          className="text-base font-bold text-slate-800"
          sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
        >
          Agregar miembros
        </Typography>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={handleAddMember}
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

      {fields.map((field, index) => (
        <Box
          key={field.id}
          sx={{
            border: "1px solid #E2E8F0",
            borderRadius: "12px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 3,
            backgroundColor: "#fff",
          }}
        >
          <Box className="flex justify-between items-center">
            <Controller
              name={`${name}.${index}.isVisible`}
              control={control}
              render={({ field: f }) => (
                <FormControlLabel
                  control={
                    <Checkbox
                      {...f}
                      checked={f.value}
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

          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Nombre
            </Typography>
            <TextField
              {...register(`${name}.${index}.name`)}
              fullWidth
              variant="outlined"
              placeholder="Nombre"
              error={
                !!errs?.aboutUs?.mainExecutivesSection?.members?.[index]?.name
              }
              helperText={
                errs?.aboutUs?.mainExecutivesSection?.members?.[index]?.name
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

          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Cargo
            </Typography>
            <TextField
              {...register(`${name}.${index}.position`)}
              fullWidth
              variant="outlined"
              placeholder="Cargo"
              error={
                !!errs?.aboutUs?.mainExecutivesSection?.members?.[index]
                  ?.position
              }
              helperText={
                errs?.aboutUs?.mainExecutivesSection?.members?.[index]
                  ?.position?.message
              }
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "white",
                },
              }}
            />
          </Box>

          <Box sx={{ width: "100%", maxWidth: "260px" }}>
            <ImageArea
              label="Foto"
              name={`${name}.${index}.photo`}
              control={control}
              width="100%"
              height={350}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          </Box>

          <Box>
            <PdfFileArea
              label="Archivo PDF"
              name={`${name}.${index}.pdfFile`}
              control={control}
              onUpload={onPdfUpload}
              onDelete={onPdfDelete}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default ExecutivesMembers;
