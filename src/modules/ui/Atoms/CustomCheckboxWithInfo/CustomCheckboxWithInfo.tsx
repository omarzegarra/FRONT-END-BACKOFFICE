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
    hasInfoMessage?: boolean;
    infoMessage?: string;
    classNameContainer?: string;
}

export const CustomCheckboxWithInfo = <T extends FieldValues>({
    rounded = false,
    control,
    name,
    label,
    className,
    checkboxClassName,
    disabled = false,
    hasInfoMessage = false,
    infoMessage,
    classNameContainer,
}: Props<T>) => {
    return (
        <div className={cn(`relative ${hasInfoMessage ? 'pb-[15px]' : ''}`, classNameContainer)}>

            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <div className={cn("flex items-center gap-2 text-sm h-full", className)}>
                        <Checkbox
                            className={cn("shrink-0 !p-0 !w-fit !h-fit", checkboxClassName)}
                            icon={!rounded ? <SquareCheckIcon /> : <UnCheckedCheckbox />}
                            checkedIcon={!rounded ? <CheckedIcon /> : <CheckedCheckbox />}
                            checked={field.value}
                            onChange={field.onChange}
                            disabled={disabled}
                        />
                        <span>{label}</span>
                    </div>
                )}
            />
            {
                hasInfoMessage && <span className='absolute -bottom-1 left-0 text-blue-500 text-xs font-normal'>
                    {infoMessage && infoMessage}
                </span>
            }
        </div>
    );
};
