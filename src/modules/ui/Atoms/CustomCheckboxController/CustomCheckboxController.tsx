import { CheckedIcon, SquareCheckIcon } from '@global/icons';
import { cn } from '@global/utils/mergeClasses';
import { Checkbox } from '@mui/material';
import { CheckedCheckbox } from 'modules/customer-registration/registration-card/company-type/form-terms-conditions/CheckedCheckbox';
import { UnCheckedCheckbox } from 'modules/customer-registration/registration-card/company-type/form-terms-conditions/UnCheckedCheckbox';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

interface Props<T extends FieldValues> {
	rounded?: boolean;
	name: Path<T>;
	control: Control<T>;
	label: string;
	className?: string;   
  	checkboxClassName?: string; 
	disabled?: boolean;
	fillCheckbox?: string;
}

export const CustomCheckboxController = <T extends FieldValues>({
	rounded = false,
	control,
	name,
	label,
	className,
  	checkboxClassName,
	disabled = false,
	fillCheckbox,
}: Props<T>) => {
	return (
		<Controller
			name={name}
			control={control}
			defaultValue={false as any}
			render={({ field }) => (
				<div className={cn("flex items-center gap-2 text-sm", className)}>
					<Checkbox
						className={cn("shrink-0 !p-0 !w-fit !h-fit", checkboxClassName)}
						icon={!rounded ? <SquareCheckIcon fill={fillCheckbox} /> : <UnCheckedCheckbox />}
						checkedIcon={!rounded ? <CheckedIcon fill={fillCheckbox} /> : <CheckedCheckbox />}
						checked={field.value ?? false}
						onChange={(e) => field.onChange(e.target.checked)}
						disabled={disabled}
					/>

					<span>{label}</span>
				</div>
			)}
		/>
	);
};
