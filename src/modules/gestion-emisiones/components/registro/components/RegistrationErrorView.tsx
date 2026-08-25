"use client";
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

interface RegistrationErrorViewProps {
  error: string;
  patrimonioSlug: string;
}

export const RegistrationErrorView = ({
  error,
  patrimonioSlug,
}: RegistrationErrorViewProps) => {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
        gap: 2,
        p: 3,
      }}
    >
      <Typography sx={{ color: "#D32F2F", fontSize: "16px", fontWeight: 600 }}>
        {error}
      </Typography>
      <Button
        variant="outlined"
        onClick={() =>
          router.push(`/intranet/gestion-emisiones/emisiones/${patrimonioSlug}`)
        }
        sx={{
          borderRadius: "10px",
          textTransform: "none",
          color: "#1164E7",
          borderColor: "#1164E7",
        }}
      >
        Volver al listado
      </Button>
    </Box>
  );
};
