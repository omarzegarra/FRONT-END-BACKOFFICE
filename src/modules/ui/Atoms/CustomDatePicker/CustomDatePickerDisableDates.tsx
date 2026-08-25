'use client';

import { CircularProgress, styled, Typography } from '@mui/material';
import {
    DatePicker,
    LocalizationProvider,
    PickersLayout,
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/es';
import { CalendarInputIcon } from 'modules/global/icons/CalendarInputIcon';
import { cn } from '@global/utils/mergeClasses';

dayjs.locale('es');

type DatePickerView = 'day' | 'month' | 'year' | 'full' | 'monthYear';

interface Props<T extends FieldValues> {
    //hasMaxDate?: boolean;
    width?: string;
    height?: string;
    label: string;
    name: Path<T>;
    control: Control<T>;
    floatingLabelText?: boolean;
    minDate?: boolean | string | Date;
    maxDate?: boolean | string | Date;
    labelClassName?: string;
    view?: DatePickerView;
    hasValidation?: boolean;
    errorMessage?: string | undefined;
    infoMessage?: string
    disabled?: boolean;
    isLoading?: boolean;
    disableWeekends?: boolean;
    shouldDisableDate?: (date: Dayjs) => boolean,
    onMonthChange?: (date: Dayjs) => void,
    disablePast?: boolean
}

const StyledPickersLayout = styled(PickersLayout)<{
    error: string | undefined;
}>(({ error }) => ({
    '.MuiDateCalendar-root': {
        color: '#282929',
        fontSize: '14px',
        borderRadius: '8px',
        borderWidth: '1px',
        borderColor: error ? '#FFC107' : '#1164E7',
        borderStyle: 'solid',
        maxHeight: '300px',
    },
    '.MuiPickersDay-root': {
        fontSize: '16px',
    },
    '.MuiDayCalendar-weekContainer .MuiTypography-root': {
        fontSize: '16px',
    },
    '.MuiPickersDay-root.Mui-selected': {
        backgroundColor: '#1164E7 !important',
        borderRadius: '4px !important',
        color: '#FFFFFF !important',
    },
    '.MuiPickersDay-root.Mui-selected:hover': {
        backgroundColor: '#0F52C6 !important',
    },
    '.MuiPickersDay-root.MuiPickersDay-today': {
        border: '2px solid #1164E7 !important',
        borderRadius: '4px !important',
    },
    '.MuiPickersSlideTransition-root.MuiDayCalendar-slideTransition': {
        minHeight: '192px !important',
    },
}));

export const CustomDatePickerDisableDates = <T extends FieldValues>({
    width = '200px',
    height = '50px',
    label,
    name,
    control,
    minDate = false,
    maxDate = false,
    floatingLabelText = true,
    labelClassName,
    view = 'full',
    hasValidation = false,
    errorMessage,
    infoMessage,
    disabled = false,
    isLoading = false,
    disableWeekends,
    shouldDisableDate,
    onMonthChange,
    disablePast
}: Props<T>) => {
    const getSlotProps = () => ({
        textField: {
            placeholder:
                view === 'day'
                    ? 'DD'
                    : view === 'month'
                        ? 'MM'
                        : view === 'year'
                            ? 'YYYY'
                            : view === 'monthYear'
                                ? 'MM/YYYY'
                                : 'dd/mm/yyyy',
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

    const renderDatePicker = (field: any) => {
        const commonProps = {
            value: field.value && !isLoading ? dayjs(field.value) : null,
            disabled: disabled || isLoading,
            minDate:
                typeof minDate === 'string' || minDate instanceof Date
                    ? dayjs(minDate)
                    : null,
            maxDate:
                typeof maxDate === 'string' || maxDate instanceof Date
                    ? dayjs(maxDate)
                    : null,
            shouldDisableDate: (date: Dayjs) => {
                let shouldDisable = false;
                if (shouldDisableDate) {
                    shouldDisable = shouldDisableDate(date);
                } ;

                if (disableWeekends && !shouldDisable) {
                    shouldDisable = disableWeekends ? [0, 6].includes(date.day()) : false
                }

                return shouldDisable;
            },
            onMonthChange: (date: Dayjs) => {
                if (onMonthChange) onMonthChange(date);
            },
            disablePast: disablePast,
            slots: {
                layout: (props: any) => (
                    <StyledPickersLayout
                        {...props}
                        error={errorMessage}
                    />
                ),
                openPickerIcon: (props: any) =>
                    !isLoading ? (
                        <CalendarInputIcon
                            {...props}
                            fill={disabled ? '#A0A0A0' : '#14205B'}
                        />
                    ) : (
                        <CircularProgress size='24px' />
                    ),
            },
            slotProps: getSlotProps(),
        };

        switch (view) {
            case 'day':
                return (
                    <DatePicker
                        {...commonProps}
                        onChange={(newValue) => {
                            field.onChange(newValue ? newValue.format('YYYY-MM-DD') : null);
                        }}
                        openTo='day'
                        views={['day']}
                        closeOnSelect={true}
                    />
                );
            case 'month':
                return (
                    <DatePicker
                        {...commonProps}
                        onChange={(newValue) => {
                            field.onChange(newValue ? newValue.format('YYYY-MM') : null);
                        }}
                        openTo='month'
                        views={['month']}
                        closeOnSelect={true}
                    />
                );
            case 'year':
                return (
                    <DatePicker
                        {...commonProps}
                        onChange={(newValue) => {
                            field.onChange(newValue ? newValue.format('YYYY') : null);
                        }}
                        openTo='year'
                        views={['year']}
                        closeOnSelect={true}
                    />
                );
            case 'monthYear':
                return (
                    <DatePicker
                        {...commonProps}
                        format='MM/YYYY'
                        value={field.value ? dayjs(field.value, 'MM/YYYY') : null}
                        onChange={(newValue) => {
                            field.onChange(newValue ? newValue.format('MM/YYYY') : null);
                        }}
                        views={['month', 'year']}
                        closeOnSelect
                    />
                );
            default:
                return (
                    <DatePicker
                        {...commonProps}
                        onChange={(newValue) => {
                            field.onChange(newValue ? newValue.format('YYYY-MM-DD') : null);
                        }}
                        closeOnSelect={true}
                    />
                );
        }
    };

    return (
        <div className={`relative h-fit ${hasValidation ? 'pb-[15px]' : ''}`}>
            <Typography
                component='label'
                variant={floatingLabelText ? 'primaryLabel' : 'secondaryLabel'}
                className={cn(labelClassName)}>
                {label}
            </Typography>
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        adapterLocale='es'>
                        {renderDatePicker(field)}
                    </LocalizationProvider>
                )}
            />
            {errorMessage
                ? <span className='absolute -bottom-1.5 left-0 text-red-500 text-xs font-normal'>
                    {errorMessage}
                </span>
                : <span className='absolute -bottom-1.5 left-0 text-blue-500 text-xs font-normal'>
                    {infoMessage && infoMessage}
                </span>
            }

        </div>
    );
};
