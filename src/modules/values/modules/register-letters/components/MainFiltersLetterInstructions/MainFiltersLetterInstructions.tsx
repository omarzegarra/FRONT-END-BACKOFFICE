'use client';

import { PencilEditIcon, SearchIcon } from '@global/icons';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useMainFiltersLetterInstructions } from './useMainFiltersLetterInstructions';
import { useRowSelection } from '@global/providers/RowSelectionProvider';
import { useRouter } from 'next/navigation';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { formatDateToYYYYMMDD } from '@global/utils/formatDate';

interface Props {
	isPending: boolean;
}

export const MainFiltersLetterInstructions = ({ isPending }: Props) => {
	const { selectRow } = useRowSelection();

	const router = useRouter();

	const {
		control,
		handleSubmit,
		onSubmit,
		dataCustomers,
		dataRequired,
		isFetchingCustomers,
		isFetchingRequired,
		setSeachCustomer,
		setSearchRequired,
		dataCompanyPermission,
		company,
		dateStart,
	} = useMainFiltersLetterInstructions();

	const handleEdit = () => {
		const date = formatDateToYYYYMMDD(selectRow[0].dateRegLetter);

		router.push(
			`/intranet/agente-de-bolsa/mantenimiento-valores-operacionales/editar-carta/${selectRow[0].companyCode}/${selectRow[0].letterCode}/${date}`,
		);
	};

	return (
		<>
			<div className='bg-white rounded-[10px] w-full'>
				<form
					onSubmit={handleSubmit(onSubmit)}
					className='px-[15px] py-4 lg:px-[26px]'>
					<div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
						<CustomSelectForms
							name='company'
							label='Empresa:'
							options={dataCompanyPermission}
							control={control}
							width='100%'
						/>
						<CustomDatePicker
							name='dateStart'
							label='Desde:'
							control={control}
							width='100%'
						/>
						<CustomDatePicker
							name='dateEnd'
							label='Hasta:'
							control={control}
							width='100%'
						/>
						<CustomInput
							name='isin'
							label='Nro ISIN:'
							control={control}
							width='100%'
							placeholder='Digite ISIN'
						/>
						<CustomSearchInput
							name='customer'
							label='Cliente:'
							options={dataCustomers}
							control={control}
							width='100%'
							onSearch={setSeachCustomer}
							loading={isFetchingCustomers}
							placeholder='Digite el cliente'
						/>
						<CustomSearchInput
							name='required'
							label='Obligado:'
							options={dataRequired}
							control={control}
							width='100%'
							onSearch={setSearchRequired}
							placeholder='Digite el cliente'
							loading={isFetchingRequired}
						/>
						<CustomInput
							name='letterNumber'
							label='Número de carta:'
							control={control}
							width='100%'
							placeholder='Digite el número'
						/>
						<CustomInput
							name='valueNumber'
							label='Número de valor:'
							control={control}
							width='100%'
							placeholder='Digite el número'
						/>
					</div>
					<div className='grid grid-cols-2 mt-5 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:flex lg:justify-end'>
						<button
							className='btn-blue lg:w-[136px]'
							type='submit'
							disabled={company === '' || dateStart === '' || isPending}>
							<SearchIcon
								sx={{
									fontSize: '17px',
									color: 'white',
								}}
							/>
							Buscar
						</button>
						<button
							className='btn-blue lg:w-[136px]'
							disabled={selectRow.length !== 1}
							onClick={handleEdit}>
							<PencilEditIcon />
							Editar
						</button>
						<button className='btn-white-blue lg:w-[140px]'>
							Exportar excel
						</button>
						<button className='btn-white-blue lg:w-[140px]'>
							Importar excel
						</button>
					</div>
				</form>
			</div>
		</>
	);
};
