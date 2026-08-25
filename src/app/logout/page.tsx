"use client";

import { Box, Button, Typography } from "@mui/material";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { gotham } from "@global/fonts/fonts";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useUnauthorizedStore } from "@global/store/unauthorized/useUnauthorizedStore";

export default function LogoutPage() {
  const router = useRouter();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const resetUnauthorized = useUnauthorizedStore((state) => state.resetUnauthorized);

  useEffect(() => {
    // Limpiar cookies / storage al cargar la página
    document.cookie = "token=; Max-Age=0; path=/;";
    document.cookie = "auth=; Max-Age=0; path=/;";
    document.cookie = "user-auth=; Max-Age=0; path=/;";
    // Quitar overlays que podrían bloquear el botón "Ir a Login" (Loader, SessionExpired)
    setLoader(false);
    resetUnauthorized();
  }, [setLoader, resetUnauthorized]);

  const handleRedirect = () => {
    router.push("/");
  };

  return (
    <Box
      className={gotham.className}
      sx={{
        position: "fixed",
        inset: 0,
        backgroundColor: "blue.500",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: 400,
          width: "100%",
          bgcolor: "transparent",
          py: 6,
          px: 4,
          borderRadius: 2,
          textAlign: "center",
        }}
      >
        <Image
          src="/imgs/loginCoril.png"
          alt="Logo Coril"
          width={140}
          height={140}
        />

        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            color: "white",
            mt: 4,
            mb: 2,
          }}
        >
          ¡Sesión cerrada!
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "white",
            mb: 4,
          }}
        >
          Se ha cerrado tu sesión correctamente.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          onClick={handleRedirect}
          sx={{ px: 6, py: 1.5 }}
        >
          Ir a Login
        </Button>
      </Box>
    </Box>
  );
}
