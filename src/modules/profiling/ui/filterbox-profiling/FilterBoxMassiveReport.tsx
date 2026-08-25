import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxProfiling } from './useFilterBoxProfiling';
import { ModalConfirmProfiling } from './ModalConfirmProfiling';

export const FilterBoxProfiling = () => {
	const {
		control,
		companiesData,
		handleSubmit,
		isValid,
		modalConfirmMethods,
		company,
	} = useFilterBoxProfiling();

	return (
		<form
			onSubmit={handleSubmit}
			className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>
			{modalConfirmMethods.open && (
				<ModalConfirmProfiling
					company={company}
					onClose={modalConfirmMethods.closeModal}
					onSubmit={handleSubmit}
					open={modalConfirmMethods.open}
				/>
			)}

			<CustomSelectForms
				name='company'
				options={companiesData}
				label='Empresa:'
				control={control}
				width='100%'
			/>

			<div className='col-span-3 md:col-span-1 xl:col-span-3 flex justify-end w-full'>
				<button
					className='w-full lg:w-[200px] h-12 btn-blue'
					type='button'
					disabled={!isValid}
					onClick={modalConfirmMethods.openModal}>
					<span className='block'>Perfilar</span>
				</button>
			</div>
		</form>
	);
};
