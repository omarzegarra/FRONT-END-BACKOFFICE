"use client";

import { Box, Typography } from "@mui/material";
import { useIntermediateAmounts } from "./useIntermediateAmounts";
import { BackButton } from "@ui/Atoms/BackButton/BackButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { FormButton } from "@ui/Atoms/FormButton";
import { DownloadIcon } from "@global/icons/DownloadIcon";

export const IntermediateAmounts = () => {
  const { control, handleSubmit, onSubmit, isValid, isPending, goBack } =
    useIntermediateAmounts();

  return (
    <Box
      sx={{
        padding: "33px 20px 20px 20px ",
        maxWidth: "360px",
        margin: "auto",
        position: "relative",
        marginTop: "40px",
      }}
    >
      <BackButton onClick={goBack} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Typography
          sx={{
            marginBottom: "30px",
            fontWeight: "700",
            fontSize: "28px",
            textAlign: "center",
            color: "blue.300",
          }}
        >
          Montos intermediados
        </Typography>
        <CustomDatePicker
          name="fileDate"
          label="Fecha de Archivo:"
          width="100%"
          control={control}
        />
        <Box sx={{ paddingTop: "40px" }}>
          <FormButton
            label="Transferir"
            icon={<DownloadIcon />}
            disabled={!isValid || isPending}
          />
        </Box>
      </form>
    </Box>
  );
};
