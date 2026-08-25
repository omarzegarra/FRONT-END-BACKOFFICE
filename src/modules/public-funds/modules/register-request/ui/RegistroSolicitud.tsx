"use client"

import { Typography } from "@mui/material"

import { RegistroSolicitudForm } from "./components/RegistroSolicitudForm/RegistroSolicitudForm"

export const RegistroSolicitud = () => {

  return (
    <div className="w-full mx-auto min-h-[calc(100vh-30rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-4">
      <Typography
        sx={{
          marginBottom: '20px',
          fontWeight: '700',
          fontSize: '16px',
          textAlign: 'left',
          color: 'blue.300',
          px: "25px"
        }}>
        Registro de solicitudes de inversión - Tipo de Colocación
      </Typography>
      <RegistroSolicitudForm />
    </div>
  )
}
