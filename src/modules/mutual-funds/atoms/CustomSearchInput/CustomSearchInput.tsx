import { cn } from '@global/utils/mergeClasses';
import {
	Autocomplete,
	CircularProgress,
	TextField,
	Typography,
} from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import {
	Control,
	Controller,
	FieldValues,
	Path,
	useWatch,
} from 'react-hook-form';
import { useDebouncedCallback } from 'use-debounce';

interface Option<D = any> {
	value: string;
	label: string;
	data?: D;
}

interface Props<T extends FieldValues, D = any> {
	width?: string;
	height?: string;
	options: D[];
	label?: string;
	name: Path<T>;
	control: Control<T>;
	onSearch?: (value: string) => void;
	loading?: boolean;
	hasInfoMessage?: boolean;
	infoMessage?: string
	placeholder?: string;
	classNameContainer?: React.HTMLAttributes<HTMLDivElement>['className'];
	variant?: 'primary' | 'secondary';
	onSelect?: (data?: D) => void;
	onOptionSelect?: (option?: Option<D>) => void;
	disabled?: boolean;
	/**
	 * Si se provee, el listbox usa `maxHeight` (auto-ajuste al contenido con tope),
	 * en lugar del alto fijo de 180px. Útil para listas con pocas opciones.
	 */
	listMaxHeight?: string;
}

export const CustomSearchInput = <T extends FieldValues, D = any>({
	width = '200px',
	height = '50px',
	options,
	label,
	name,
	control,
	onSearch,
	loading,
	hasInfoMessage,
	infoMessage,
	placeholder,
	classNameContainer,
	onOptionSelect,
	onSelect,
	disabled = false,
	variant = 'primary',
	listMaxHeight,
}: Props<T>) => {
	const [open, setOpen] = useState(false);
	const [inputValue, setInputValue] = useState('');
	const previousWatchedValue = useRef<string>('');

	const watchedValue = useWatch({ control, name });

	useEffect(() => {
		const opt = options.find((o) => o.value === watchedValue);

		if (previousWatchedValue.current !== (watchedValue ?? '')) {
			setInputValue(opt ? opt.label : '');
			previousWatchedValue.current = watchedValue ?? '';
		}

		onSelect?.(opt ? opt.data : undefined);
	}, [watchedValue, options, onSelect]);

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const handleDebounce = useDebouncedCallback((value: string) => {
		onSearch && onSearch(value);
	}, 1500);

	return (
		<div className={cn(`relative ${hasInfoMessage ? 'pb-[15px]' : ''}`, classNameContainer)}>
			{label && (
				<Typography
					component='label'
					variant={variant === 'primary' ? 'primaryLabel' : 'secondaryLabel'}>
					{label}
				</Typography>
			)}
			<Controller
				name={name}
				control={control}
				render={({ field }) => {
					const currentOption =
						options.find((opt) => opt.value === field.value) ?? null;

					return (
						<Autocomplete
							disabled={disabled || loading}
							sx={{ width, height }}
							value={currentOption}
							inputValue={inputValue}
							open={open}
							onOpen={handleOpen}
							onClose={handleClose}
							isOptionEqualToValue={(option, value) =>
								option.label === value.label
							}
							getOptionLabel={(option) => option.label}
							options={options}
							loading={loading}
							slotProps={{
								listbox: {
									sx: {
										...(listMaxHeight
											? { maxHeight: listMaxHeight }
											: { height: '180px' }),
										color: 'blue.400',
										fontWeight: '400',
										fontSize: label !== '' ? '14px' : '16px',
										paddingY: '0px',
										borderRadius: '10px',
										border: '1px solid',
										borderColor: 'blue.200',
										'& .MuiAutocomplete-option': {
											paddingY: '12px',
										},
									},
								},
								popper: {
									sx: {
										'&.MuiPopper-root.MuiAutocomplete-popper.MuiAutocomplete-popperDisablePortal.css-hkhpda-MuiPopper-root-MuiAutocomplete-popper':
										{
											inset: '10px auto auto 0px !important',
										},
									},
								},
							}}
							onChange={(_, newValue: Option<D> | null) => {
								field.onChange(newValue ? newValue.value : '');
								setInputValue(newValue ? newValue.label : '');
								onSelect?.(newValue ? newValue.data : undefined);
								onOptionSelect?.(newValue ?? undefined);
							}}
							onInputChange={(_, newInputValue, reason) => {
								if (reason === 'input' || reason === 'clear') {
									setInputValue(newInputValue);
									handleDebounce(newInputValue);
								}
							}}
							noOptionsText='Sin resultados'
							loadingText={
								<CircularProgress
									sx={{
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
									color='inherit'
									size={20}
								/>
							}
							renderInput={(params) => (
								<TextField
									{...params}
									sx={{
										'&.MuiFormControl-root': {
											height: '100%',
										},
										'& .MuiInputBase-root': {
											height: '100%',
											paddingTop:
												label && variant === 'primary' ? '18px' : '5px',
											paddingBottom: '4px',
											paddingLeft: '15px',
											border: '1px solid',
											borderColor: 'blue.400',
											borderRadius: '10px',
											fontSize: '14px',
											fontWeight: '400',
											boxShadow: 'none',

											'&.Mui-focused': {
												borderColor: 'blue.400',
												boxShadow: 'none',
											},

											'&:hover': {
												borderColor: 'blue.400',
											},
										},

										'& .MuiInputBase-input': {
											padding: '0 !important',
										},

										'& .MuiOutlinedInput-notchedOutline': {
											display: 'none',
										},
									}}
									placeholder={placeholder}
									slotProps={{
										input: {
											...params.InputProps,
											endAdornment: (
												<>
													{loading ? (
														<CircularProgress
															color='inherit'
															size={20}
														/>
													) : null}
													{params.InputProps.endAdornment}
												</>
											),
										},
									}}
								/>
							)}
						/>
					);
				}}
			/>
			{
				hasInfoMessage && <span className='absolute -bottom-1.5 left-0 text-blue-500 text-xs font-normal'>
					{infoMessage && infoMessage}
				</span>
			}
		</div>
	);
};
