import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { ActionsFilterBoxPatrimony } from './ActionsFilterBoxPatrimony';
import { useFilterBoxPatrimony } from 'modules/conciliations/hooks/useFilterBoxPatrimony';
import { TransferModal } from '../../transfer-modal/TransferModal';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';

export const FilterBoxDataPatrimony = () => {
	const {
		control,
		dataLibraries,
		handleSubmit,
		onSubmit,
		transferReconciliation,
		libraryWatch,
		dateToWatch,
		onResetForm,
		isFetchingLibraries,
		setSearchLibrary,
	} = useFilterBoxPatrimony();

	return (
		<>
			{transferReconciliation.open && (
				<TransferModal
					open={transferReconciliation.open}
					onClose={transferReconciliation.closeModal}
				/>
			)}
			<form
				onSubmit={handleSubmit(onSubmit)}
				className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>
				<CustomSearchInput
					name='library'
					label='Librería:'
					control={control}
					loading={isFetchingLibraries}
					options={dataLibraries}
					onSearch={setSearchLibrary}
					placeholder='Digite una librería'
					width='100%'
				/>

				<CustomDatePicker
					name='dateTo'
					label='Fecha hasta:'
					control={control}
					width='100%'
				/>

				<ActionsFilterBoxPatrimony
					transferConciliation={transferReconciliation.openModal}
					onResetForm={onResetForm}
					disabledButtons={
						(libraryWatch === '' && dateToWatch === '') || isFetchingLibraries
					}
				/>
			</form>
		</>
	);
};
