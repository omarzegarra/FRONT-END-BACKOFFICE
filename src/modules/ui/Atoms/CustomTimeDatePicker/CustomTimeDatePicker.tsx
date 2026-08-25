import { Typography } from '@mui/material';
import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

interface Props<T extends FieldValues> {
	control: Control<T>;
	name: Path<T>;
	label: string;
	hasValidation?: boolean;
	floatingLabelText: boolean;
	errorMessage?: string;
	width?: string;
	height?: string;
	disabled?: boolean;
}

export const CustomTimeDatePicker = <T extends FieldValues>({
	control,
	name,
	label,
	hasValidation,
	floatingLabelText = true,
	errorMessage,
	width = '200px',
	height = '50px',
	disabled = false,
}: Props<T>) => {
	const getSlotProps = () => ({
		textField: {
			sx: floatingLabelText
				? {
						backgroundColor: disabled ? '#F5F5F5' : 'white',
						color: disabled ? '#A0A0A0' : 'inherit',
						height,
						width,
						'&.MuiFormControl-root': {
							minWidth: 'auto',
							background: 'transparent',
						},
						'& .MuiSelect-select': {
							width: `${width} !important`,
							minWidth: 'none',
							height,
							paddingTop: '18px',
							paddingBottom: '4px',
							paddingLeft: '15px',
							fontSize: '14px',
							fontWeight: '400',
							color: disabled ? '#A0A0A0' : 'inherit',
						},
						'& .MuiInputBase-input': {
							paddingTop: '18px',
							paddingBottom: '4px',
							paddingLeft: '15px',
							fontSize: '14px',
							fontWeight: '400',
							color: disabled ? '#A0A0A0' : 'inherit',
						},
						'& .MuiInputBase-adornedEnd': {
							height: '100%',
							borderRadius: '10px',
							background: 'white',
						},
						'& .MuiOutlinedInput-root': {
							'& .MuiOutlinedInput-notchedOutline': {
								borderColor: disabled ? '#A0A0A0' : '#000',
							},
						},
				  }
				: {
						height: 48,
						width: '100%',
						color: disabled ? '#A0A0A0' : 'inherit',
						borderRadius: '10px',
						'& .MuiInputBase-root': {
							height: 48,
							backgroundColor: 'white',
							borderRadius: '10px',
						},
						'& .MuiOutlinedInput-root': {
							'& .MuiOutlinedInput-notchedOutline': {
								borderColor: disabled ? '#A0A0A0' : '#000',
							},
						},
				  },
		},
	});

	return (
		<div className={`relative h-fit ${hasValidation ? 'pb-[15px]' : ''}`}>
			<Typography
				component='label'
				variant={floatingLabelText ? 'primaryLabel' : 'secondaryLabel'}>
				{label}
			</Typography>
			<Controller
				name={name}
				control={control}
				render={({ field }) => (
					<LocalizationProvider
						dateAdapter={AdapterDayjs}
						adapterLocale='es'>
						<TimePicker
							value={field.value ? dayjs(field.value, 'HH:mm') : null}
							onChange={(newValue) => {
								field.onChange(newValue ? newValue.format('HH:mm') : null);
							}}
							ampm={false}
							views={['hours', 'minutes']}
							slotProps={getSlotProps()}
						/>
					</LocalizationProvider>
				)}
			/>
			<span className='absolute -bottom-1.5 left-0 text-red-500 text-xs font-normal'>
				{errorMessage && errorMessage}
			</span>
		</div>
	);
};
