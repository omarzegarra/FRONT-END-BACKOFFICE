import { Box, TextField, InputAdornment, TextFieldProps } from "@mui/material";

export const ColorPicker = (props: TextFieldProps) => {
  const value = (props.value as string) || "#000000";

  return (
    <TextField
      {...props}
      InputProps={{
        ...props.InputProps,
        startAdornment: (
          <InputAdornment position="start">
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: "4px",
                backgroundColor: value,
                border: "1px solid #CBD5E1",
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <input
                type="color"
                value={value}
                onChange={props.onChange as any}
                style={{
                  opacity: 0,
                  width: "150%",
                  height: "150%",
                  position: "absolute",
                  top: "-25%",
                  left: "-25%",
                  cursor: "pointer",
                }}
              />
            </Box>
          </InputAdornment>
        ),
      }}
    />
  );
};
