"use client";

import {
  Box,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { ColorPicker } from "modules/corporate-website/shared/ColorPicker";
import type { GeneralInformationSectionProps } from "../interfaces/GeneralInformationSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const GeneralInformationSection = ({
  businesses,
  companyId,
  data,
  onChange,
  onUpload,
  onDelete,
  showWhistleblowingChannel = false,
}: GeneralInformationSectionProps) => {
  const currentOccupant = businesses.find(
    (b) => b.order === data.sortOrder && b.id !== companyId,
  );

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
        <Box>
          <Typography className={LABEL_CLASS}>Nombre de empresa</Typography>
          <TextField
            placeholder="Nombre de empresa"
            value={data.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Abreviatura</Typography>
          <TextField
            placeholder="Abreviatura"
            value={data.abbreviation}
            onChange={(e) => onChange({ abbreviation: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Color primario</Typography>
          <ColorPicker
            placeholder="Color primario"
            value={data.primaryColor}
            onChange={(e) => onChange({ primaryColor: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Ordenamiento</Typography>
          <TextField
            placeholder="Ordenamiento"
            type="number"
            value={data.sortOrder}
            onChange={(e) => onChange({ sortOrder: Number(e.target.value) })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
            error={!!currentOccupant}
            helperText={
              currentOccupant
                ? `Posición ocupada por: ${currentOccupant.name} (Se intercambiarán al guardar)`
                : ""
            }
          />
        </Box>
      </Box>

    <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 3 }}>
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={data.clientRegistrationButtonActive}
              onChange={(e) =>
                onChange({ clientRegistrationButtonActive: e.target.checked })
              }
            />
          }
          label={
            <Typography className="text-sm font-medium text-gray-700">
              Botón activo
            </Typography>
          }
        />
        <Box sx={{ mt: 1.5 }}>
          <Typography className={LABEL_CLASS}>
            Link de botón Hazte cliente
          </Typography>
          <TextField
            placeholder="https://www.example.com"
            value={data.clientRegistrationButtonLink}
            onChange={(e) =>
              onChange({ clientRegistrationButtonLink: e.target.value })
            }
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
      </Box>
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={data.myAccountButtonActive}
              onChange={(e) =>
                onChange({ myAccountButtonActive: e.target.checked })
              }
            />
          }
          label={
            <Typography className="text-sm font-medium text-gray-700">
              Botón activo
            </Typography>
          }
        />
        <Box sx={{ mt: 1.5 }}>
          <Typography className={LABEL_CLASS}>
            Link de botón Mi cuenta
          </Typography>
          <TextField
            placeholder="https://www.example.com"
            value={data.myAccountButtonLink}
            onChange={(e) => onChange({ myAccountButtonLink: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
      </Box>

      {showWhistleblowingChannel && (
        <Box>
          <FormControlLabel
            control={
              <Checkbox
                checked={data.whistleblowingChannelButtonActive ?? false}
                onChange={(e) =>
                  onChange({
                    whistleblowingChannelButtonActive: e.target.checked,
                  })
                }
              />
            }
            label={
              <Typography className="text-sm font-medium text-gray-700">
                Botón activo
              </Typography>
            }
          />
          <Box sx={{ mt: 1.5 }}>
            <Typography className={LABEL_CLASS}>
              Link de botón Canal de denuncias
            </Typography>
            <TextField
              placeholder="https://www.example.com"
              value={data.whistleblowingChannelButtonLink ?? ""}
              onChange={(e) =>
                onChange({ whistleblowingChannelButtonLink: e.target.value })
              }
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
        </Box>
      )}

      <Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={data.whatsappActive ?? false}
              onChange={(e) => onChange({ whatsappActive: e.target.checked })}
            />
          }
          label={
            <Typography className="text-sm font-medium text-gray-700">
              WhatsApp activo
            </Typography>
          }
        />
        <Box sx={{ mt: 1.5 }}>
          <Typography className={LABEL_CLASS}>Número de WhatsApp</Typography>
          <TextField
            placeholder="Ejm: +51 987654321"
            value={data.whatsappNumber ?? ""}
            onChange={(e) => onChange({ whatsappNumber: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
      </Box>
    </Box>

    <Box sx={{ mt: 3 }}>
      <ImageArea
        label="Subir logo a color"
        value={data.colorLogoUrl}
        onChange={(url) => onChange({ colorLogoUrl: url })}
        onUpload={onUpload}
        onDelete={onDelete}
        emptyTitle="Arrastra o selecciona el logo"
        emptySubtitle=""
        width={350}
        height={150}
      />
    </Box>
    </Box>
  );
};
