import React from 'react';
import { Autocomplete, Box, CircularProgress, TextField } from '@mui/material';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

interface Option {
	value: string;
	label: string;
}

interface Props<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	options: Option[];
	isLoading?: boolean;
	placeholder?: string;
	width?: string;
	disabled?: boolean;
	disablePortal?: boolean;
}

export const CustomSearchSelectForms = <T extends FieldValues>({
	name,
	control,
	options,
	isLoading = false,
	placeholder = '-- Seleccione --',
	width = '100%',
	disabled = false,
	disablePortal = true,
}: Props<T>) => {
	const [inputValue, setInputValue] = React.useState('');

	const normalize = (text: string) =>
		text
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLowerCase();

	const filtered = React.useMemo(() => {
		const query = normalize(inputValue);
		return query
			? options.filter((o) => normalize(o.label).includes(query))
			: options;
	}, [inputValue, options]);

	return (
		<Controller
			name={name}
			control={control}
			render={({ field }) => (
				<Autocomplete
					options={filtered}
					getOptionLabel={(o) => (typeof o === 'string' ? o : o.label)}
					value={options.find((opt) => opt.value === field.value) ?? null}
					inputValue={inputValue}
					onInputChange={(_, newInput) => setInputValue(newInput)}
					onChange={(_, newValue) => {
						field.onChange(newValue ? newValue.value : '');
						if (!newValue) setInputValue('');
					}}
					loading={isLoading}
					disabled={isLoading || disabled}
					disablePortal={disablePortal}
					clearOnEscape
					noOptionsText='Sin opciones'
					loadingText='Cargando...'
					sx={{
						width,
						'& .MuiAutocomplete-listbox': {
							maxHeight: 180,
							padding: 0,
						},
						'& .MuiOutlinedInput-root': {
							borderRadius: '10px',
							backgroundColor: 'white',
							height: '50px',
							padding: '0 !important',
							paddingRight: '9px !important',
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
						'& .MuiAutocomplete-root.Mui-focused .MuiOutlinedInput-notchedOutline':
							{
								border: '1px solid',
								borderColor: 'blue.200',
							},
					}}
					renderOption={(props, option) => (
						<Box
							component='li'
							{...props}
							key={option.value}
							title={option.label}
							sx={{
								display: 'block',
								color: 'blue.400',
								'&:hover': { backgroundColor: 'skyblue.400' },
								fontWeight: '400',
								fontSize: '14px',
								paddingY: '12px',
								whiteSpace: 'nowrap',
								overflow: 'hidden',
								textOverflow: 'ellipsis',
							}}>
							{option.label}
						</Box>
					)}
					renderInput={(params) => (
						<TextField
							{...params}
							placeholder={isLoading ? '' : placeholder}
							variant='outlined'
							inputProps={{
								...params.inputProps,
								onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
									// Enter no debe enviar el formulario: en un Autocomplete es
									// para confirmar la opción resaltada, no para buscar.
									if (e.key === 'Enter') e.preventDefault();
									params.inputProps.onKeyDown?.(e);
								},
								onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
									params.inputProps.onBlur?.(e);
									const seleccionado = options.find((opt) => opt.value === field.value);
									if (seleccionado) {
										setInputValue(seleccionado.label);
										return;
									}
									// No se eligió una opción de la lista: en vez de descartar el
									// texto (lo que dejaría el filtro vacío y mostraría todo), se
									// usa tal cual como criterio de búsqueda -- así "Buscar" no
									// encuentra nada si no hay ninguna coincidencia real.
									field.onChange(inputValue.trim());
								},
							}}
							sx={{
								'& .MuiInputBase-input': {
									fontSize: '14px',
									fontWeight: '400',
									paddingLeft: '15px !important',
								},
							}}
							InputProps={{
								...params.InputProps,
								endAdornment: (
									<>
										{isLoading && <CircularProgress size={18} />}
										{params.InputProps.endAdornment}
									</>
								),
							}}
						/>
					)}
				/>
			)}
		/>
	);
};
