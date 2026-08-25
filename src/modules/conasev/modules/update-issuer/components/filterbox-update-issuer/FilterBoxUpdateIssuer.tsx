import { ActionsFilterBoxUpdateIssuer } from './ActionsFilterBoxUpdateIssuer';
import { useFilterBoxUpdateIssuer } from '../../hooks/useFilterBoxUpdateIssuer';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';

export const FilterBoxUpdateIssuer = ({
	openModal,
}: {
	openModal: () => void;
}) => {
	const {
		control,
		handleSubmit,
		handleReset,
		handleExportExcel,
	} = useFilterBoxUpdateIssuer();

	return (
		<form
			onSubmit={handleSubmit}
			className='bg-white w-full px-4 py-6 min-[850px]:grid min-[850px]:grid-cols-2 min-[850px]:gap-4 xl:grid-cols-3 space-y-4 min-[850px]:space-y-0 rounded-b-xl'>
			<CustomInput
				isUpperCase
				name='issuerCode'
				label='Cod. Emisor:'
				placeholder='Digite el codigo'
				control={control}
				width='100%'
			/>

			<ActionsFilterBoxUpdateIssuer
				onClear={handleReset}
				onExport={handleExportExcel}
				openEditModal={openModal}
			/>
		</form>
	);
};
