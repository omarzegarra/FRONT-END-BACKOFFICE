"use client";

import {
  Box,
  Checkbox,
  Collapse,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { ArrowDownIcon } from "@global/icons";
import { useState } from "react";
import type { WhatsappSectionProps } from "../interfaces/WhatsappSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };
const SECTION_WRAPPER_SX = {
  bgcolor: "white",
  borderRadius: "12px",
  overflow: "hidden",
};
const SECTION_HEADER_SX = {
  px: "24px",
  py: "16px",
  bgcolor: "#F3F7FC",
  borderBottom: "1px solid #E2E8F0",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer",
};

export const WhatsappSection = ({ data, onChange }: WhatsappSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <Box sx={SECTION_WRAPPER_SX}>
      <Box onClick={() => setIsExpanded(!isExpanded)} sx={SECTION_HEADER_SX}>
        <Typography
          sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
        >
          WhatsApp
        </Typography>
        <ArrowDownIcon
          sx={{
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            color: "#64748b",
            fontSize: 22,
            transition: "transform 0.3s ease",
          }}
        />
      </Box>
      <Collapse in={isExpanded}>
        <Box sx={{ py: 3, px: 3 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={data.whatsappActive ?? false}
                onChange={(e) =>
                  onChange({ whatsappActive: e.target.checked })
                }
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
              onChange={(e) =>
                onChange({ whatsappNumber: e.target.value })
              }
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};
