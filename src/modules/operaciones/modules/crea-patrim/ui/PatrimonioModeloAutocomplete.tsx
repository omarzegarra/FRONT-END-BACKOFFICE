'use client';

import React from 'react';
import { Autocomplete, TextField, Typography } from '@mui/material';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

export interface PatrimonioOpcion {
    value: string;
    label: string;
    codsubg: string;
}

interface Props<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    opciones: PatrimonioOpcion[];
    label?: string;
}

export const PatrimonioModeloAutocomplete = <T extends FieldValues>({
    name,
    control,
    opciones,
    label = 'Patrimonio Modelo',
}: Props<T>) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => {
                const selectedOpcion = opciones.find((o) => o.value === field.value) ?? null;

                return (
                    <div className="relative">
                        {label && (
                            <Typography component="label" variant="secondaryLabel">
                                {label}
                            </Typography>
                        )}
                        <Autocomplete
                            options={opciones}
                            getOptionLabel={(o) => o.label}
                            isOptionEqualToValue={(option, value) => option.value === value.value}
                            value={selectedOpcion}
                            onChange={(_, newValue) => {
                                field.onChange(newValue ? newValue.value : '');
                            }}
                            noOptionsText="Sin resultados"
                            disablePortal
                            ListboxProps={{
                                sx: {
                                    maxHeight: '220px',
                                    padding: '0px',
                                    borderRadius: '10px',
                                    fontSize: '13px',
                                    color: '#14205B',
                                    '& .MuiAutocomplete-option': {
                                        paddingY: '10px',
                                        borderBottom: '1px solid #F3F3FA',
                                    },
                                },
                            }}
                            sx={{
                                width: '100%',
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '10px',
                                    backgroundColor: 'white',
                                    height: '50px',
                                    paddingTop: '0 !important',
                                    paddingBottom: '0 !important',
                                    fontSize: '14px',
                                    color: '#14205B',
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#E7E9EB',
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#1164E7',
                                },
                                '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#1164E7',
                                },
                                '& .MuiAutocomplete-input': {
                                    padding: '0 !important',
                                    paddingLeft: '4px !important',
                                    fontSize: '14px',
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="Buscar patrimonio..."
                                    variant="outlined"
                                    sx={{
                                        '& .MuiInputBase-input::placeholder': {
                                            fontSize: '13px',
                                            color: '#9FA4BC',
                                        },
                                    }}
                                />
                            )}
                        />
                    </div>
                );
            }}
        />
    );
};
