'use client';

import React from 'react';
import { Autocomplete, CircularProgress, TextField, Typography } from '@mui/material';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { ClienteItem } from '../interfaces/crea-patrim.interface';

interface Props<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    clientes: ClienteItem[];
    isLoading?: boolean;
    label?: string;
    errorMessage?: string;
    disabled?: boolean;
}

const MAX_VISIBLE = 80;

const normalize = (text: string) =>
    text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

export const ClienteSearchAutocomplete = <T extends FieldValues>({
    name,
    control,
    clientes,
    isLoading = false,
    label = 'Código de Cliente',
    errorMessage,
    disabled = false,
}: Props<T>) => {
    const [inputValue, setInputValue] = React.useState('');

    const filteredOptions = React.useMemo(() => {
        const query = normalize(inputValue);
        if (!query) return clientes.slice(0, MAX_VISIBLE);

        const results: ClienteItem[] = [];
        for (const c of clientes) {
            if (results.length >= MAX_VISIBLE) break;
            if (
                normalize(c.codigoCliente).includes(query) ||
                normalize(c.ruc).includes(query) ||
                normalize(c.nombreCompleto).includes(query)
            ) {
                results.push(c);
            }
        }
        return results;
    }, [inputValue, clientes]);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => {
                const selectedCliente = clientes.find(
                    (c) => c.codigoCliente === field.value
                ) ?? null;

                return (
                    <div className="relative">
                        {label && (
                            <Typography
                                component="label"
                                variant="secondaryLabel"
                            >
                                {label}
                            </Typography>
                        )}
                        <Autocomplete
                            disabled={disabled}
                            options={filteredOptions}
                            getOptionLabel={(c) =>
                                `${c.codigoCliente} - ${c.ruc} - ${c.nombreCompleto}`
                            }
                            isOptionEqualToValue={(option, value) =>
                                option.codigoCliente === value.codigoCliente
                            }
                            value={selectedCliente}
                            inputValue={inputValue}
                            onInputChange={(_, newInput, reason) => {
                                setInputValue(newInput);
                                if (reason === 'clear') field.onChange('');
                            }}
                            onChange={(_, newValue) => {
                                field.onChange(newValue ? newValue.codigoCliente : '');
                                if (newValue) {
                                    setInputValue(
                                        `${newValue.codigoCliente} - ${newValue.ruc} - ${newValue.nombreCompleto}`
                                    );
                                }
                            }}
                            loading={isLoading}
                            loadingText="Cargando clientes..."
                            noOptionsText={
                                inputValue.length === 0
                                    ? 'Escriba para buscar...'
                                    : 'Sin resultados'
                            }
                            filterOptions={(x) => x}
                            disablePortal
                            clearOnEscape
                            disableClearable={false}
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
                            renderOption={(props, option) => (
                                <li {...props} key={option.codigoCliente}>
                                    <div className="flex flex-col py-0.5">
                                        <span className="font-semibold text-[#14205B] text-[13px]">
                                            {option.codigoCliente} — {option.ruc}
                                        </span>
                                        <span className="text-gray-200 text-[12px] truncate max-w-[500px]">
                                            {option.nombreCompleto}
                                        </span>
                                    </div>
                                </li>
                            )}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder="Buscar por código, RUC o nombre..."
                                    variant="outlined"
                                    InputProps={{
                                        ...params.InputProps,
                                        endAdornment: (
                                            <>
                                                {isLoading ? (
                                                    <CircularProgress
                                                        color="inherit"
                                                        size={16}
                                                    />
                                                ) : null}
                                                {params.InputProps.endAdornment}
                                            </>
                                        ),
                                    }}
                                    sx={{
                                        '& .MuiInputBase-input::placeholder': {
                                            fontSize: '13px',
                                            color: '#9FA4BC',
                                        },
                                    }}
                                />
                            )}
                        />
                        {errorMessage && (
                            <span className="text-red-100 text-xs mt-1 block">
                                {errorMessage}
                            </span>
                        )}
                    </div>
                );
            }}
        />
    );
};
