import { cn } from '@global/utils/mergeClasses';
import {
  Autocomplete,
  CircularProgress,
  TextField,
  Typography,
} from '@mui/material';

interface Option {
  value: string;
  label: string;
}

interface Props {
  width?: string;
  height?: string;
  options: Option[];
  label?: string;
  value: string;
  onChange: (value: string) => void;
  variant?: 'primary' | 'secondary';
  labelClassName?: string;
  isLoading?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  placeholder?: string;
  noOptionsText?: string;
}

export const CustomAutocompleteStandalone = ({
  width = '200px',
  height = '50px',
  options,
  label,
  value,
  onChange,
  labelClassName,
  containerClassName,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  placeholder = 'Escriba para buscar...',
  noOptionsText = 'Sin resultados',
}: Props) => {
  const selectedOption =
    options.find((op) => op.value === value) ?? null;

  return (
    <div className={cn('relative', containerClassName)}>
      {label && (
        <Typography
          component='label'
          variant={variant === 'primary' ? 'primaryLabel' : 'secondaryLabel'}
          className={cn(labelClassName)}
        >
          {label}
        </Typography>
      )}

      <Autocomplete
        value={selectedOption}
        onChange={(_, newValue) => onChange(newValue ? newValue.value : '')}
        options={options}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, val) => option.value === val.value}
        disabled={isLoading || disabled}
        loading={isLoading}
        loadingText='Cargando...'
        noOptionsText={noOptionsText}
        disablePortal
        slotProps={{
          listbox: {
            sx: {
              maxHeight: '220px',
              padding: '0px',
              borderRadius: '10px',
              border: '1px solid',
              borderColor: 'blue.200',
              fontSize: '14px',
              color: 'blue.400',
              '& .MuiAutocomplete-option': {
                paddingY: '12px',
              },
            },
          },
        }}
        sx={{
          width,
          height,
          '& .MuiOutlinedInput-root': {
            height,
            backgroundColor: 'white',
            borderRadius: '10px',
            paddingTop: label && variant === 'primary' ? '18px !important' : '0 !important',
            paddingBottom: label && variant === 'primary' ? '4px !important' : '0 !important',
            paddingLeft: '15px !important',
            fontSize: '14px',
            fontWeight: '400',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'blue.400',
            borderWidth: '1px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'blue.400',
          },
          '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
            border: '1px solid',
            borderColor: 'blue.200',
          },
          '& .MuiAutocomplete-input': {
            padding: '0 !important',
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={placeholder}
            variant='outlined'
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoading ? (
                    <CircularProgress color='inherit' size={16} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
            sx={{
              '& .MuiInputBase-input::placeholder': {
                fontSize: '13px',
                color: '#9FA4BC',
                opacity: 1,
              },
            }}
          />
        )}
      />
    </div>
  );
};
