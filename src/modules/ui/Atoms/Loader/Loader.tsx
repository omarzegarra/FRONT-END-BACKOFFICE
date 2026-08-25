"use client";

import React from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import Image from "next/image";
import { Box } from "@mui/material";

const Loader: React.FC = () => {
  const { isLoading } = useLoaderStore();

  if (!isLoading) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100vh",
        zIndex: "99999",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.3)",
      }}
    >
      <Image
        src={"/imgs/loader.gif"}
        alt="Cargando ..."
        width={116}
        height={114}
      />
    </Box>
  );
};

export default Loader;
