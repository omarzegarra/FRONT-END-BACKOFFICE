import type { JSX } from "react";
import { Checkbox } from '@mui/material';
import { UnCheckedCheckbox } from '../../customer-registration/registration-card/company-type/form-terms-conditions/UnCheckedCheckbox';
import { CheckedCheckbox } from '../../customer-registration/registration-card/company-type/form-terms-conditions/CheckedCheckbox';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { cn } from '@global/utils/mergeClasses';
import { CheckedIcon, SquareCheckIcon } from '@global/icons';
import { Component, useId } from 'react';

interface CompanyTypesContainerProps<T extends FieldValues> {
	control: Control<T>;
	name: Path<T>;
	label: string;
	className?: string;
	rounded?: boolean;
	extraComponent?: JSX.Element;
	link?: string;
}

export const FormTerms = <T extends FieldValues>({
	control,
	label,
	name,
	className,
	rounded = true,
	extraComponent,
	link,
}: CompanyTypesContainerProps<T>) => {
	const formTerms = useId();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field: { onChange, value } }) => {
				return (
					<div
						className={cn('w-full', {
							'flex items-center': extraComponent,
						})}>
						<div className={cn('flex items-center gap-2 text-base', className)}>
							<Checkbox
								id={formTerms}
								checked={value}
								onChange={(e) => {
									onChange(e.target.checked);
								}}
								icon={rounded ? <UnCheckedCheckbox /> : <SquareCheckIcon />}
								checkedIcon={
									rounded ? <CheckedCheckbox /> : <CheckedIcon size={24} />
								}
							/>
							{link ? (
								<a
									href={link}
									target='_blank'
									rel='noreferrer'
									className='text-blue-400 text-justify underline font-medium'>
									{label}
								</a>
							) : (
								<label
									htmlFor={formTerms}
									className='text-blue-400 text-justify'>
									{label}
								</label>
							)}
						</div>
						{extraComponent && <div className='ml-2'>{extraComponent}</div>}
					</div>
				);
			}}
		/>
	);
};
