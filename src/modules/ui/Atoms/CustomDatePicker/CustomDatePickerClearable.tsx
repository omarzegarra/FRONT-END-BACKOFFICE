'use client';

import { Button, CircularProgress, styled, Typography } from '@mui/material';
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
    disabled?: boolean;
    isLoading?: boolean;
    disableWeekends?: boolean;
    clearable?: boolean;
}

const StyledPickersLayout = styled(PickersLayout)<{
    error: string | undefined;
}>(({ error }) => ({
    '.MuiDateCalendar-root': {
        color: '#282929',
        fontSize: '14px',
        borderRadius: '8px',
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

export const CustomDatePickerClearable = <T extends FieldValues>({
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
    disabled = false,
    isLoading = false,
    disableWeekends,
    clearable = false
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
            shouldDisableDate: (date: Dayjs) =>
                disableWeekends ? [0, 6].includes(date.day()) : false,
            slots: {
                layout: CustomLayout,
                openPickerIcon: (props: any) =>
                    !isLoading ? (
                        <CalendarInputIcon
                            {...props}
                            fill={disabled ? '#A0A0A0' : '#14205B'}
                        />
                    ) : (
                        <CircularProgress size="24px" />
                    ),
            },
            slotProps: {
                ...getSlotProps(),
                field: {
                    clearable
                }
            },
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
                        closeOnSelect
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
            <span className='absolute -bottom-1.5 left-0 text-red-500 text-xs font-normal'>
                {errorMessage && errorMessage}
            </span>
        </div>
    );
};


function CustomLayout(props) {
    const { slots, slotProps, onAccept, onClose, ...other } = props;

    return (
        <StyledPickersLayout
            {...other}
            error={slotProps?.textField?.error}
            slots={{
                ...slots,
                actionBar: (actionProps) => (
                    <div
                        className="MuiPickersActionBar-root"
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '8px 16px',
                            borderTop: '1px solid #e0e0e0',
                        }}
                    >
                        {actionProps.actions?.includes('clear') && (
                            <Button
                                variant="text"
                                onClick={() => {
                                    actionProps.onClear?.();
                                    onAccept?.(null);
                                    onClose?.();
                                }}
                            >
                                Limpiar
                            </Button>
                        )}
                        {actionProps.actions?.includes('today') && (
                            <Button
                                variant="text"
                                onClick={() => {
                                    actionProps.onSetToday?.();
                                    onAccept?.();
                                    onClose?.();
                                }}
                            >
                                Hoy
                            </Button>
                        )}
                    </div>
                ),
            }}
            slotProps={{
                ...slotProps,
                actionBar: { actions: ['clear', 'today'] },
                popper: {
                    ...(slotProps?.popper ?? {}),
                    disablePortal: false,
                    disableEnforceFocus: true,
                    disableAutoFocus: true,
                },
            }}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                '& .MuiPickersActionBar-root': {
                    order: 2,
                    borderTop: '1px solid #e0e0e0',
                    padding: '8px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    mt: 1,
                },
                '& .MuiDateCalendar-root': {
                    order: 1,
                },
            }}
        />
    );
}
