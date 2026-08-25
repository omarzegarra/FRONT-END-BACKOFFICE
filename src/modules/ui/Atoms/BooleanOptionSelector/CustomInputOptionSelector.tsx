import type { JSX } from "react";
import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { BooleanOptionSelector } from './BooleanOptionSelector';

interface Props<T extends FieldValues> {
	control: Control<T>;
	name: Path<T>;
	label: string;
	className?: string;
	popoverElement?: JSX.Element;
	disabled?: boolean;
}

export const CustomInputOptionSelector = <T extends FieldValues>({
	control,
	label,
	name,
	className,
	popoverElement,
	disabled 
}: Props<T>) => {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field }) => (
				<BooleanOptionSelector
					label={label}
					value={field.value}
					onChange={field.onChange}
					className={className}
					popoverElement={popoverElement}
					disabled={disabled}
					{...field}
					
				/>
			)}
		/>
	);
};
