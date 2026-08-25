import {
  Box,
  TextField,
  Typography,
  MenuItem,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Controller, useWatch } from "react-hook-form";
import { OurCompaniesInputsProps } from "../interfaces/OurCompaniesInputsProps";
import { ImageArea } from "../../../../../shared/ImageArea";
import { ColorPicker } from "../../../../../shared/ColorPicker";
import { useOurCompaniesSelection } from "../hooks/useOurCompaniesSelection";

export const OurCompaniesInputs = ({
  control,
  titleName,
  descriptionName,
  companiesName,
  onUpload,
  onDelete,
}: OurCompaniesInputsProps) => {
  const { selectedCompanyId, setSelectedCompanyId } =
    useOurCompaniesSelection();

  const companies =
    useWatch({
      control,
      name: companiesName,
    }) || [];

  const selectedIndex = companies.findIndex(
    (c: any) => c.id === selectedCompanyId,
  );
  const companyBase = `${companiesName}.${selectedIndex}`;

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
          Descripción
        </Typography>
        <Controller
          name={descriptionName}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              multiline
              rows={2}
              variant="outlined"
              placeholder="Descripción"
              error={!!error}
              helperText={error?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>

      <Typography sx={{ fontWeight: 600, color: "#14205B", mt: 1 }}>
        Configurar card de empresa
      </Typography>

      <Box>
        <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          Selecciona la empresa
        </Typography>
        <TextField
          select
          fullWidth
          value={selectedCompanyId}
          onChange={(e) => setSelectedCompanyId(e.target.value)}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
        >
          {companies.map((company: any) => (
            <MenuItem key={company.id} value={company.id}>
              {company.name}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {selectedIndex !== -1 && (
        <Box
          key={selectedCompanyId}
          sx={{
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Controller
            name={`${companyBase}.isVisible`}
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
                    sx={{ fontSize: "14px", color: "#1e293b", fontWeight: 500 }}
                  >
                    Mostrar empresa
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
                name={`${companyBase}.abbreviation`}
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
                name={`${companyBase}.name`}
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
                name={`${companyBase}.color`}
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
                name={`${companyBase}.url`}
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

          <Box sx={{ width: "100%", maxWidth: "500px" }}>
            <ImageArea
              label="Imagen"
              name={`${companyBase}.image`}
              control={control}
              width="100%"
              height={400}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          </Box>

          <Box>
            <Typography className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
              Descripción
            </Typography>
            <Controller
              name={`${companyBase}.description`}
              control={control}
              defaultValue=""
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  value={field.value || ""}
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
      )}
    </Box>
  );
};
