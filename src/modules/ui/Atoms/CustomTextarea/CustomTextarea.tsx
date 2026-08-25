import { cn } from '@global/utils/mergeClasses';
import { Box } from '@mui/material';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

interface Props<T extends FieldValues> {
	placeholder?: string;
	width?: string;
	height?: string;
	name: Path<T>;
	control: Control<T>;
	classNameContainer?: React.HTMLAttributes<HTMLDivElement>['className'];
	label?: string;
	classNameTextarea?: React.HTMLAttributes<HTMLTextAreaElement>['className'];
	disabled?: boolean;
}

export const CustomTextarea = <T extends FieldValues>({
	placeholder,
	height,
	width,
	name,
	control,
	classNameContainer,
	label,
	classNameTextarea,
	disabled = false,
}: Props<T>) => {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field }) => (
				<div
					className={cn(
						'w-full min-h-[139px]',
						classNameContainer,
						width,
						height,
					)}>
					{label && (
						<label className='pb-[7px] text-blue-400 text-xs font-normal'>
							{label}
						</label>
					)}
					<textarea
						{...field}
						disabled={disabled}	
						className={cn(
							'border border-blue-400 rounded-[10px] text-black p-[10px] bg-[#F3F3F3] resize-none w-full h-full outline-none',
							classNameTextarea,
						)}
						placeholder={placeholder}
					/>
				</div>
			)}
		/>
	);
};
