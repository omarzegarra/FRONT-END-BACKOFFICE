import {
  Autocomplete,
  TextField,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";

interface Option {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  onSearch?: (query: string) => void;
  placeholder?: string;
  isLoading?: boolean;
  disabled?: boolean;
  noOptionsText?: string;
  loadingText?: string;
  getOptionLabel?: (option: Option) => string;
}

export const SearchableSelect = ({
  options,
  value,
  onChange,
  onSearch,
  placeholder = "Buscar...",
  isLoading = false,
  disabled = false,
  noOptionsText = "No se encontraron resultados",
  loadingText,
  getOptionLabel = (option) => option.label,
}: SearchableSelectProps) => {
  return (
    <Autocomplete
      options={options}
      getOptionLabel={getOptionLabel}
      value={options.find((o) => o.value === value) || null}
      onChange={(_, newValue) => {
        onChange(newValue?.value ?? "");
      }}
      filterOptions={(x) => x}
      onInputChange={(_, newValue, reason) => {
        if (reason === "input") {
          onSearch?.(newValue);
        }
      }}
      onClose={() => {
        onSearch?.("");
      }}
      isOptionEqualToValue={(option, val) => option.value === val.value}
      disabled={disabled}
      loading={isLoading}
      ListboxProps={{ style: { maxHeight: "280px", padding: "0px" } }}
      slotProps={{
        paper: {
          sx: {
            mt: "2px",
            borderRadius: "10px",
            border: "1px solid #1164E7",
            boxShadow: "0px 4px 16px rgba(17, 100, 231, 0.08)",
            overflow: "hidden",
          },
        },
      }}
      renderOption={(props, option, { index }) => {
        const { key, ...restProps } = props;
        return (
          <Box
            key={option.value}
            component="li"
            {...restProps}
            sx={{
              py: "14px",
              px: "20px",
              fontSize: "14px",
              color: "#1D2939",
              backgroundColor: index === 0 ? "#EBF3FF" : "transparent",
              borderBottom: "1px solid #F2F4F7",
              cursor: "pointer",
              "&:hover": { backgroundColor: "#EBF3FF !important" },
              "&:last-child": { borderBottom: "none" },
            }}
          >
            {option.label}
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          variant="outlined"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {isLoading && loadingText ? (
                  <Typography
                    sx={{
                      fontSize: "13px",
                      color: "#667085",
                      whiteSpace: "nowrap",
                      mr: "4px",
                    }}
                  >
                    {loadingText}
                  </Typography>
                ) : isLoading ? (
                  <CircularProgress color="inherit" size={18} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              backgroundColor: "#FFFFFF",
              height: "56px",
              fontSize: "14px",
              "& fieldset": { borderColor: "#D0D5DD" },
              "&:hover fieldset": { borderColor: "#1164E7" },
              "&.Mui-focused fieldset": {
                borderColor: "#1164E7",
                borderWidth: "1.5px",
              },
            },
            "& .MuiOutlinedInput-input": {
              fontSize: "14px",
              color: "#1D2939",
              "&::placeholder": { color: "#98A2B3", opacity: 1 },
            },
          }}
        />
      )}
      noOptionsText={
        isLoading ? (
          <Typography
            sx={{
              py: 1,
              fontSize: "14px",
              color: "#667085",
              textAlign: "center",
            }}
          >
            Buscando...
          </Typography>
        ) : (
          <Typography
            sx={{
              py: 1,
              fontSize: "14px",
              color: "#667085",
              textAlign: "center",
            }}
          >
            {noOptionsText}
          </Typography>
        )
      }
    />
  );
};
