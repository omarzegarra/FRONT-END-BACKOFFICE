import { Autocomplete, TextField } from '@mui/material';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

interface Option {
	value: string | number;
	label: string;
}

interface Props<T extends FieldValues> {
	width?: string;
	height?: string;
	options: Option[];
	label?: string;
	name: Path<T>;
	control: Control<T>;
}

export const CustomAutocomplete = <T extends FieldValues>({
	width = '200px',
	height = '50px',
	options,
	label,
	name,
	control,
}: Props<T>) => {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field }) => {
				const defaultValue =
					field.value === '' || field.value === 0
						? { value: field.value, label: 'Seleccione' }
						: options.find((option) => option.value === field.value);

				return (
					<Autocomplete
						{...field}
						sx={{
							width,
							height,
						}}
						disablePortal
						options={[{ value: '', label: 'Seleccione' }, ...(options || [])]}
						getOptionLabel={(option) => option.label}
						value={defaultValue || null}
						onChange={(_, newValue) => {
							field.onChange(newValue ? newValue.value : null);
						}}
						onBlur={() => {
							if (!field.value) {
								field.onChange('');
							}
						}}
						isOptionEqualToValue={(option, value) =>
							option.value === value.value
						}
						slotProps={{
							listbox: {
								sx: {
									height: '180px',
									color: 'blue.400',
									fontWeight: '400',
									fontSize: '14px',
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
						renderInput={(params) => (
							<TextField
								{...params}
								label={label}
								sx={{
									'&.MuiFormControl-root': {
										height: '100%',
									},
									'& .MuiInputBase-root': {
										height: '100%',
										paddingLeft: '14px',
										paddingTop: label && '20px',
										borderColor: 'blue.400',
										borderWidth: '1px',
										borderRadius: '10px',
										fontSize: '14px',
										fontWeight: '400',
										_hover: {
											borderColor: 'blue.400',
										},
									},
									'& .MuiInputBase-input': {
										padding: '0 !important',
										borderColor: 'blue.400',
										_hover: {
											borderColor: 'blue.400',
										},
									},
									'& .MuiOutlinedInput-notchedOutline': {
										borderColor: 'transparent',
										_hover: {
											borderColor: 'transparent',
										},
									},
									'& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline':
										{
											borderColor: 'transparent',
										},
									'& .MuiAutocomplete-listbox': {
										height: '180px',
									},
									'& .MuiAutocomplete-option': {
										padding: '12px',
									},
									'& .css-qthytj-MuiPopper-root-MuiAutocomplete-popper': {
										inset: '10px auto auto 0px',
									},
									'& .MuiInputLabel-root': {
										transform: 'translate(14px, 12px) scale(1)', 
									},
									'& .MuiInputLabel-shrink': {
										transform: 'translate(14px, 2px) scale(0.75)', 
									},
								}}
							/>
						)}
					/>
				);
			}}
		/>
	);
};
