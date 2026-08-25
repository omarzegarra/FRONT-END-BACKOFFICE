import { cn } from '@global/utils/mergeClasses';
import {
  CircularProgress,
  MenuItem,
  Select,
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
  disabledDefaultValue?: boolean;
  placeholder?: string;
}

export const CustomSelectStandalone = ({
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
  disabledDefaultValue = true,
  placeholder = '-- Seleccione --',
}: Props) => {
  const hasDefaultOption = options?.some((op) => op.value === '' || op.value === '0');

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

      <Select
        value={isLoading ? '' : value}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
        disabled={isLoading || disabled}
        MenuProps={{
          PaperProps: {
            sx: {
              mt: 1,
              border: '1px solid',
              borderColor: 'blue.200',
              borderRadius: '10px',
            },
          },
          MenuListProps: {
            sx: {
              padding: '0px',
              maxHeight: '180px',
            },
          },
        }}
        sx={{
          height,
          width,
          backgroundColor: 'white',
          borderRadius: '10px',
          '& .MuiSelect-select':
            label && variant === 'primary'
              ? {
                  paddingTop: '18px',
                  paddingBottom: '4px',
                  paddingLeft: '15px',
                  fontSize: '14px',
                  fontWeight: '400',
                }
              : {
                  fontSize: '14px',
                  fontWeight: '400',
                },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'blue.400',
            borderWidth: '1px',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            border: '1px solid',
            borderColor: 'blue.200',
          },
        }}
      >
        {!hasDefaultOption && (
          <MenuItem
            value=''
            disabled={disabledDefaultValue}
            sx={{
              color: 'blue.400',
              '&:hover': {
                backgroundColor: 'skyblue.400',
              },
              fontWeight: '400',
              fontSize: '14px',
              paddingY: '12px',
            }}
          >
            {isLoading ? '' : placeholder}
            {isLoading && (
              <div className='absolute top-1/2 right-2 -translate-y-[30%]'>
                <CircularProgress size='24px' />
              </div>
            )}
          </MenuItem>
        )}

        {options?.map((op) => (
          <MenuItem
            key={op.value}
            value={op.value}
            sx={{
              color: 'blue.400',
              '&:hover': {
                backgroundColor: 'skyblue.400',
              },
              fontWeight: '400',
              fontSize: '14px',
              paddingY: '12px',
            }}
          >
            {op.label}
          </MenuItem>
        ))}
      </Select>
    </div>
  );
};
