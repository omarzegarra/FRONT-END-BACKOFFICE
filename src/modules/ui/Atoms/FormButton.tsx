"use client";

import React from "react";
import { Button, Box } from "@mui/material";

export interface FormButtonProps {
  disabled: boolean;
  label: string;
  onClick?: VoidFunction;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export const FormButton: React.FC<FormButtonProps> = ({
  disabled,
  label,
  onClick,
  icon,
  iconPosition = "right",
}) => {
  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={disabled}
      className="btn-blue w-full h-[48px]"
    >
      {icon && iconPosition === "left" && (
        <Box
          component="span"
          sx={{ mr: 1, display: "flex", alignItems: "center" }}
        >
          {icon}
        </Box>
      )}
      {label}
      {icon && iconPosition === "right" && (
        <Box
          component="span"
          sx={{ ml: 1, display: "flex", alignItems: "center" }}
        >
          {icon}
        </Box>
      )}
    </button>
  );
};
