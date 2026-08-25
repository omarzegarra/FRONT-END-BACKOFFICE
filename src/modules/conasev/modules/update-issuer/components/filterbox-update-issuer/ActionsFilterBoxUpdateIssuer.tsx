import { PencilEditIcon, SearchIcon, SendSquareIcon } from '@global/icons';
import { useRowSelect } from '@global/providers/RowSelectProvider';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface IActionsFilterBoxAddressUbigeo {
	openEditModal: () => void;
	onClear: () => void;
	onExport: () => void;
}

export const ActionsFilterBoxUpdateIssuer = ({
	openEditModal,
	onClear,
	onExport,
}: IActionsFilterBoxAddressUbigeo) => {
	const { selectRow } = useRowSelect();
	const shouldDisableAction = selectRow.length === 0 || selectRow.length > 1;

	return (
		<div className='col-span-4 flex items-center flex-col min-[850px]:flex-row justify-end gap-4'>
			<CustomButton
				variant='primary'
				type='submit'
				sizes='sm'
				className='w-full min-[850px]:w-fit'>
				<SearchIcon className='text-white text-[17px]' />
				Buscar
			</CustomButton>
			<CustomButton
				variant='outline-icon'
				sizes='sm'
				type='button'
				className='w-full min-[850px]:w-fit'
				onClick={onExport}>
				<SendSquareIcon
					fill={`#1164E7`}
					className='text-[17px]'
				/>
				Exportar excel
			</CustomButton>
			<CustomButton
				variant='outline-icon'
				sizes='sm'
				type='button'
				className='w-full min-[850px]:w-fit'
				onClick={openEditModal}
				disabled={shouldDisableAction}>
				<PencilEditIcon className='text-[17px]' />
				Editar
			</CustomButton>
			<CustomButton
				type='button'
				variant='outline'
				sizes='sm'
				onClick={onClear}
				className='w-full min-[850px]:w-fit'>
				Limpiar
			</CustomButton>
		</div>
	);
};
