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
import type { MyAccountSectionProps } from "../interfaces/MyAccountSectionProps";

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

export const MyAccountSection = ({ data, onChange }: MyAccountSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <Box sx={SECTION_WRAPPER_SX}>
      <Box onClick={() => setIsExpanded(!isExpanded)} sx={SECTION_HEADER_SX}>
        <Typography
          sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}
        >
          Botón: Mi cuenta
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
        <Box sx={{ py: 3, px: 0 }}>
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
          <Box sx={{ mt: 1 }}>
            <Typography className={LABEL_CLASS}>
              Link de botón Mi cuenta
            </Typography>
            <TextField
              placeholder="https://exstranet.example.com"
              value={data.myAccountButtonLink}
              onChange={(e) =>
                onChange({ myAccountButtonLink: e.target.value })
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
