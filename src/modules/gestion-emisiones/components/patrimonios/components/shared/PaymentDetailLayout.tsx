import type { ReactNode } from "react";
import { Paper, Typography } from "@mui/material";

interface PaymentDetailLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const PaymentDetailLayout = ({
  title,
  subtitle,
  children,
}: PaymentDetailLayoutProps) => (
  <Paper
    sx={{
      maxWidth: 1440,
      mx: "auto",
      border: "1px solid #E4E7EC",
      borderRadius: "16px",
      p: { xs: 3, md: 6 },
      background: "#FFFFFF",
      boxShadow:
        "0 4px 16px rgba(16,24,40,0.08), 0 1px 3px rgba(16,24,40,0.04)",
    }}
  >
    <Typography
      component="h1"
      sx={{
        textAlign: "center",
        color: "#14205B",
        fontWeight: 700,
        fontSize: { xs: 20, md: 24 },
        mb: 1,
      }}
    >
      {title}
    </Typography>
    {subtitle ? (
      <Typography
        sx={{ textAlign: "center", color: "#667085", fontSize: 14, mb: 3 }}
      >
        {subtitle}
      </Typography>
    ) : null}
    {children}
  </Paper>
);
