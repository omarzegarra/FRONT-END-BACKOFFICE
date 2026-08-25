"use client";

import { Box, Button, TextField, Typography } from "@mui/material";
import { Controller, FieldValues, Path, Control } from "react-hook-form";
import { useRef, useState } from "react";

interface CustomFolderInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  width?: string;
}

export const CustomFolderInput = <T extends FieldValues>({
  name,
  control,
  label,
  width = "100%",
}: CustomFolderInputProps<T>) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [folderPath, setFolderPath] = useState<string>("");

  const handleFolderChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: string) => void
  ) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      // webkitRelativePath devuelve una ruta relativa tipo "Carpeta/archivo.txt"
      // Tomamos el primer segmento como el nombre de la carpeta.
      const relativePath = files[0].webkitRelativePath;
      const folderName = relativePath.split("/")[0];
      setFolderPath(folderName);
      onChange(folderName);
    } else {
      setFolderPath("");
      onChange("");
    }
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Box sx={{ mt: 2, width }}>
          <Typography
            component="label"
            sx={{
              color: "blue.300",
              paddingBottom: "10px !important",
              display: "block",
              fontWeight: "500",
            }}
          >
            {label}
          </Typography>
          <TextField
            value={folderPath}
            onClick={() => inputRef.current?.click()}
            InputProps={{
              readOnly: true,
            }}
            fullWidth
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            sx={{
              backgroundColor: "white",
              borderRadius: "10px",
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                "& fieldset": {
                  borderColor: "#777EA0",
                },
                "&:hover fieldset": {
                  borderColor: "#0A3D8D",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#0A3D8D",
                },
              },
            }}
          />
          <input
            type="file"
            ref={inputRef}
            style={{ display: "none" }}
            {...({ webkitdirectory: "true" } as any)}
            onChange={(e) => handleFolderChange(e, field.onChange)}
          />
        </Box>
      )}
    />
  );
};
