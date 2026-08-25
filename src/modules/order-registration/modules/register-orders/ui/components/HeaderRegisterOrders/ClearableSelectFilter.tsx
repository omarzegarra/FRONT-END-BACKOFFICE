'use client';

import { Control, FieldValues, Path, useWatch } from 'react-hook-form';
import { IconButton } from '@mui/material';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CloseIcon } from '@global/icons';

interface Option {
	value: string;
	label: string;
}

interface ClearableSelectFilterProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	label?: string;
	options: Option[];
	width?: string;
	isLoading?: boolean;
	placeholder?: string;
	onClear: () => void;
}

// Wrapper local para agregarle un botón de limpiar ("X") a CustomSelectForms sin tocar ese átomo
// compartido (147 consumidores en todo el proyecto, ver conversación 2026-08-19). Broker/Estado no
// necesitan este wrapper: usan CustomMultiSelect (MUI Autocomplete), que ya trae el "X" de fábrica.
// El botón se posiciona por `bottom` (no por `top: 50%` del bloque completo) porque el borde
// inferior del contenedor de CustomSelectForms coincide con el borde inferior del propio Select,
// sin importar si hay label arriba — alinearlo por `top` tendría que descontar la altura del label.
export const ClearableSelectFilter = <T extends FieldValues>({
	name,
	control,
	onClear,
	...selectProps
}: ClearableSelectFilterProps<T>) => {
	const value = useWatch({ control, name });
	const hasValue = Boolean(value);

	return (
		<div className='relative'>
			<CustomSelectForms
				name={name}
				control={control}
				{...selectProps}
			/>
			{hasValue && (
				// IconButton (no un <button> plano) a propósito: es el mismo componente que MUI usa
				// por debajo del clearIndicator de Autocomplete (Broker/Estado) — así el círculo gris
				// con transparencia al hover sale gratis, sin reinventarlo, y queda visualmente
				// idéntico al de los demás filtros.
				<IconButton
					aria-label='Limpiar filtro'
					onClick={onClear}
					size='small'
					sx={{ position: 'absolute', bottom: '12px', right: '32px', zIndex: 10 }}>
					<CloseIcon
						size={16}
						iconColor='#777EA0'
					/>
				</IconButton>
			)}
		</div>
	);
};
