import { cn } from "@global/utils/mergeClasses";
import {
  CircularProgress,
  MenuItem,
  Select,
  Skeleton,
  Typography,
} from "@mui/material";
import { FieldValues, Path, Controller, Control } from "react-hook-form";

interface Option {
  value: string;
  label: string;
}

interface Props<T extends FieldValues> {
  width?: string;
  height?: string;
  options: Option[];
  label?: string;
  name: Path<T>;
  control: Control<T>;
  variant?: "primary" | "secondary";
  labelClassName?: string;
  isLoading?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  disabledDefaultValue?: boolean;
  hasErrorMessage?: boolean;
  errorMessage?: string;
  errorMessageVariant?: "absolute" | "stacked";
  placeholder?: string;
}

export const CustomSelectForms = <T extends FieldValues>({
  width = "200px",
  height = "50px",
  options,
  label,
  name,
  control,
  labelClassName,
  containerClassName,
  variant = "primary",
  isLoading = false,
  disabled = false,
  disabledDefaultValue = true,
  hasErrorMessage = false,
  errorMessage,
  errorMessageVariant = "absolute",
  placeholder = "-- Seleccione --",
}: Props<T>) => {
  const shouldShowError = Boolean(hasErrorMessage && errorMessage);
  const isStackedErrorMessage = errorMessageVariant === "stacked";

  return (
    <div
      className={cn(
        containerClassName,
        isStackedErrorMessage ? "flex flex-col gap-1" : "relative",
        {
          "pb-[0px]": shouldShowError && !isStackedErrorMessage,
        },
      )}
      style={{ width }}
    >
      {label && (
        <Typography
          component="label"
          variant={variant === "primary" ? "primaryLabel" : "secondaryLabel"}
          className={cn(labelClassName)}
        >
          {label}
        </Typography>
      )}

			<Controller
				name={name}
				control={control}
				render={({ field }) => (
					<Select
						{...field}
						displayEmpty
						value={isLoading ? '' : field.value}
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
								borderColor: shouldShowError ? 'error.main' : 'blue.400',
								borderWidth: '1px',
							},
							'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
								border: '1px solid',
								borderColor: shouldShowError ? 'error.main' : 'blue.200',
							},
							'&:hover .MuiOutlinedInput-notchedOutline': {
								borderColor: shouldShowError ? 'error.main' : 'blue.400',
							},
						}}>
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
							}}>
							{isLoading ? '' : placeholder}
							{isLoading && (
								<div className='absolute top-1/2 right-2 -translate-y-[30%]'>
									<CircularProgress size='24px' />
								</div>
							)}
						</MenuItem>
						{options
							? options.map((op, i) => (
									<MenuItem
										key={`${op.value}-${i}`}
										value={op?.value || ''}
										sx={{
											color: 'blue.400',
											'&:hover': {
												backgroundColor: 'skyblue.400',
											},
											fontWeight: '400',
											fontSize: '14px',
											paddingY: '12px',
										}}>
										{op.label}
									</MenuItem>
							  ))
							: []}
					</Select>
				)}
			/>

      {shouldShowError && (
        <span
          className={cn(
            "text-red-500 text-xs font-normal",
            isStackedErrorMessage
              ? "leading-tight"
              : "absolute -bottom-4 left-0",
          )}
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
};
