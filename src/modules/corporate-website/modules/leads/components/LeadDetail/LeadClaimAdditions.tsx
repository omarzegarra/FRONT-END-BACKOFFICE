"use client";

import {
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  Link,
} from "@mui/material";
import type { ClaimLead } from "../../interfaces/Leads";

interface LeadClaimAdditionsProps {
  claimLead: ClaimLead;
}

const SECTION_TITLE_COLOR = "#1B2559";
const LABEL_COLOR = "#64748B";
const VALUE_COLOR = "#1E293B";
const CHECKBOX_COLOR = "#B3CFFF";

export const LeadClaimAdditions = ({ claimLead }: LeadClaimAdditionsProps) => {
  return (
    <>
      <Box sx={{ mt: 5 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: SECTION_TITLE_COLOR,
            mb: 2.5,
            fontSize: "1.125rem",
          }}
        >
          Identificación del bien contratado
        </Typography>
        <RadioGroup row value={claimLead.isProject ? "proyecto" : "servicio"}>
          <FormControlLabel
            value="proyecto"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{ color: claimLead.isProject ? VALUE_COLOR : "#94A3B8" }}
              >
                Proyecto
              </Typography>
            }
          />
          <FormControlLabel
            value="servicio"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{ color: !claimLead.isProject ? VALUE_COLOR : "#94A3B8" }}
              >
                Servicio
              </Typography>
            }
          />
        </RadioGroup>
        <Box sx={{ mt: 2.5 }}>
          <Typography sx={{ fontSize: "0.8125rem", color: LABEL_COLOR, mb: 1 }}>
            Detalle
          </Typography>
          <Typography sx={{ color: VALUE_COLOR }}>
            {claimLead.itemDetail || "—"}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ mt: 5 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: SECTION_TITLE_COLOR,
            mb: 2.5,
            fontSize: "1.125rem",
          }}
        >
          Detalle de la Reclamación y Pedido del Consumidor
        </Typography>
        <RadioGroup row value={claimLead.isClaim ? "reclamo" : "queja"}>
          <FormControlLabel
            value="reclamo"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{ color: claimLead.isClaim ? VALUE_COLOR : "#94A3B8" }}
              >
                Reclamo
              </Typography>
            }
          />
          <FormControlLabel
            value="queja"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{ color: !claimLead.isClaim ? VALUE_COLOR : "#94A3B8" }}
              >
                Queja
              </Typography>
            }
          />
        </RadioGroup>
        <Box sx={{ mt: 2.5 }}>
          <Typography sx={{ fontSize: "0.8125rem", color: LABEL_COLOR, mb: 1 }}>
            Detalle
          </Typography>
          <Typography sx={{ color: VALUE_COLOR }}>
            {claimLead.claimDetail || "—"}
          </Typography>
        </Box>
        <Box sx={{ mt: 2.5 }}>
          <Typography sx={{ fontSize: "0.8125rem", color: LABEL_COLOR, mb: 1 }}>
            Pedido
          </Typography>
          <Typography sx={{ color: VALUE_COLOR }}>
            {claimLead.consumerRequest || "—"}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ mt: 5 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: SECTION_TITLE_COLOR,
            mb: 2.5,
            fontSize: "1.125rem",
          }}
        >
          Notificación del resultado del reclamo al correo consignado
        </Typography>
        <RadioGroup row value={claimLead.shouldNotify ? "si" : "no"}>
          <FormControlLabel
            value="si"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{ color: claimLead.shouldNotify ? VALUE_COLOR : "#94A3B8" }}
              >
                Si, notificar
              </Typography>
            }
          />
          <FormControlLabel
            value="no"
            control={
              <Radio
                size="small"
                sx={{ color: "#E2E8F0", "&.Mui-checked": { color: "#CBD5E1" } }}
                disabled
              />
            }
            label={
              <Typography
                sx={{
                  color: !claimLead.shouldNotify ? VALUE_COLOR : "#94A3B8",
                }}
              >
                No, notificar
              </Typography>
            }
          />
        </RadioGroup>
        <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={claimLead.acceptedPolicies}
                sx={{
                  color: CHECKBOX_COLOR,
                  "&.Mui-checked": { color: CHECKBOX_COLOR },
                  "&.Mui-disabled": { color: CHECKBOX_COLOR },
                }}
                disabled
              />
            }
            label={
              <Typography sx={{ fontSize: "0.875rem", color: "#94A3B8" }}>
                He leído y acepto las{" "}
                <Link href="#" underline="always" sx={{ color: "#B3CFFF" }}>
                  Políticas de Protección de Datos Personales.
                </Link>
              </Typography>
            }
          />
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={claimLead.acceptedConsent}
                sx={{
                  color: CHECKBOX_COLOR,
                  "&.Mui-checked": { color: CHECKBOX_COLOR },
                  "&.Mui-disabled": { color: CHECKBOX_COLOR },
                }}
                disabled
              />
            }
            label={
              <Typography sx={{ fontSize: "0.875rem", color: "#94A3B8" }}>
                He leído y acepto el{" "}
                <Link href="#" underline="always" sx={{ color: "#B3CFFF" }}>
                  Consentimiento de Tratamiento de Datos para Fiinalidades
                  Adicionales.
                </Link>
              </Typography>
            }
          />
        </Box>
      </Box>
    </>
  );
};
