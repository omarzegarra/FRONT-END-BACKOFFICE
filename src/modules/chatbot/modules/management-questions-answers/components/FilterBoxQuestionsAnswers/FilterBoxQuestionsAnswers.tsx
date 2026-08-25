import { AddSquareIcon, SearchIcon } from '@global/icons';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxQuestionsAnswers } from './useFilterBoxQuestionsAnswers';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';

type Props = {
	optionsCategories: { label: string; value: string }[];
};

export const FilterBoxQuestionsAnswers = ({ optionsCategories }: Props) => {
	const {
		control,
		handleSubmit,
		isValid,
		openModalCreateQuestion,
		// optionsCategories,
		optionsResponsables,
		handleOpenCreateQuestion,
		onResetValues,
		handleDownloadQuestion,
	} = useFilterBoxQuestionsAnswers();

	return (
		<form
			className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
			onSubmit={handleSubmit}
		>
			<CustomInput
				control={control}
				label='Buscar por pregunta:'
				name='searchByQuestion'
				width='100%'
				placeholder='Digite la pregunta'
			/>

			<CustomInput
				control={control}
				label='Buscar por respuesta:'
				name='searchByAnswer'
				width='100%'
				placeholder='Digite la respuesta'
			/>

			<CustomSelectForms
				control={control}
				name='category'
				label='Categoría:'
				options={optionsCategories}
				width='100%'
			/>

			<CustomSelectForms
				control={control}
				name='responsible'
				label='Responsable:'
				options={optionsResponsables}
				width='100%'
			/>

			<CustomSelectForms
				control={control}
				name='state'
				label='Estado:'
				options={[
					{ value: 'Activo', label: 'Activo' },
					{ value: 'Inactivo', label: 'Inactivo' },
				]}
				width='100%'
			/>

			<div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end sm:col-span-1 md:col-span-2 xl:col-span-4'>
				<button
					className='w-full lg:w-[200px] h-12 btn-blue'
					type='submit'
					disabled={!isValid}
				>
					<SearchIcon />
					<span className='block'>Buscar</span>
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue'
					type='button'
					onClick={onResetValues}
				>
					Limpiar
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
					type='button'
					onClick={() => handleDownloadQuestion.mutate()}
				>
					<DownloadIcon fill='#1164E7' />
					<span className='block'>Exportar</span>
				</button>

				<button
					className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
					type='button'
					onClick={handleOpenCreateQuestion}
				>

				<AddSquareIcon fill='#1164E7' />
				<span className='block'>Nueva Pregunta</span>
			</button>
		</div>
		</form >
	);
};
