import { useState, useRef, useEffect } from 'react';
import {
	FieldValues,
	Path,
	Controller,
	Control,
	UseFormSetValue,
	PathValue,
} from 'react-hook-form';
import { cn } from '@global/utils/mergeClasses';
import { CustomButton } from '../CustomButton/CustomButton';
import { AddSquareIcon, ArrowDownIcon } from '@global/icons';
import { Typography, CircularProgress } from '@mui/material';

export interface Option {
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
	variant?: 'primary' | 'secondary';
	labelClassName?: string;
	isLoading?: boolean;
	disabled?: boolean;
	containerClassName?: string;
	setValue?: UseFormSetValue<T>;
	onAddOption?: (option: Option) => void;
}

export const ExtendableSelect = <T extends FieldValues>({
	width = '200px',
	height = '50px',
	options,
	label,
	name,
	control,
	labelClassName,
	containerClassName,
	variant = 'primary',
	isLoading = false,
	disabled = false,
	onAddOption,
	setValue,
}: Props<T>) => {
	const [showDropdown, setShowDropdown] = useState(false);
	const [showAddInput, setShowAddInput] = useState(false);
	const [newOption, setNewOption] = useState('');
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setShowDropdown(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<div
			className={cn('relative', containerClassName)}
			ref={dropdownRef}>
			{label && (
				<Typography
					component='label'
					variant={variant === 'primary' ? 'primaryLabel' : 'secondaryLabel'}
					className={cn(labelClassName)}>
					{label}
				</Typography>
			)}

			<Controller
				name={name}
				control={control}
				render={({ field }) => {
					const handleSelect = (value: string) => {
						field.onChange(value);
						setValue?.(name, value as PathValue<T, Path<T>>);
						setShowDropdown(false);
					};

					const handleCancel = () => {
						setNewOption('');
						setShowAddInput(false);
					};

					const handleAddOption = () => {
						if (!newOption.trim()) return;
						const option = { value: newOption.trim(), label: newOption.trim() };
						onAddOption?.(option);
						setNewOption('');
						setShowAddInput(false);
						handleSelect(option.value);
					};

					return (
						<>
							<div
								className={cn(
									'flex items-center justify-between cursor-pointer',
									'border border-blue-400 rounded-lg bg-white',
									'px-4 py-2 text-sm relative',
									{
										'opacity-50': disabled || isLoading,
										'pointer-events-none': disabled || isLoading,
									},
								)}
								style={{ width, height }}
								onClick={() =>
									!disabled && !isLoading && setShowDropdown(!showDropdown)
								}>
								<span className='truncate'>
									{options.find((o) => o.value === field.value)?.label ||
										'-- Seleccione --'}
								</span>
								{isLoading ? (
									<CircularProgress
										size={20}
										className='ml-2'
									/>
								) : (
									<ArrowDownIcon className='ml-2' />
								)}

								{showDropdown && (
									<div
										className={cn(
											'absolute top-full left-0 z-50 w-full',
											'bg-white border border-blue-200 rounded-lg shadow-lg',
											' max-h-60 overflow-y-auto',
										)}>
										{options.map((op) => (
											<div
												key={op.value}
												className={cn(
													'px-4 py-3 cursor-pointer hover:bg-[#E7F0FD]',
													'text-blue-400 text-sm',
													{
														'bg-[#E7F0FD]': op.value === field.value,
													},
												)}
												onClick={() => {
													setShowAddInput(false);
													handleSelect(op.value);
												}}>
												{op.label}
											</div>
										))}

										<>
											<div
												className={cn(
													'px-4 py-3 cursor-pointer hover:bg-[#E7F0FD]',
													'text-blue-400 text-sm flex items-center gap-2',
												)}
												onClick={(e) => {
													e.stopPropagation();
													setShowAddInput(true);
												}}>
												<AddSquareIcon className='text-base' />
												<span>Agregar otro</span>
											</div>
										</>

										{showAddInput && (
											<div
												className={cn('p-4')}
												onClick={(e) => e.stopPropagation()}>
												<input
													value={newOption}
													onChange={(e) => setNewOption(e.target.value)}
													placeholder='Ingrese nuevo valor'
													className='mb-3 border-2 rounded-lg p-3 w-full outline-none placeholder:text-gray-50'
												/>
												<div className='flex justify-end gap-2'>
													<CustomButton
														sizes='sm'
														variant='outline'
														onClick={handleCancel}>
														Cancelar
													</CustomButton>
													<CustomButton
														sizes='sm'
														onClick={handleAddOption}>
														<AddSquareIcon className='text-base' />
														Agregar
													</CustomButton>
												</div>
											</div>
										)}
									</div>
								)}
							</div>
						</>
					);
				}}
			/>
		</div>
	);
};
