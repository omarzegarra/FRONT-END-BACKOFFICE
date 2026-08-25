import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { useFilterBoxAccountingClose } from './useFilterBoxAccountingClose';
import { SearchIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useWatch } from 'react-hook-form';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { CustomModalInput } from '@ui/Atoms/CustomModalInput/CustomModalInput';
import ExchangeAdjustmentProgressModal from '../ExchangeAdjustmentProgressModal/ExchangeAdjustmentProgressModal';
import InputableChargesResultModal from '../InputableChargesResultModal/InputableChargesResultModal';

export const FilterBoxAccountingClose = () => {
	const { 
		control, 
		handleSubmit, 
		isValid, 
		selectRow, 
		modalMethods,
		modalExchangeMethods,
		handleClean, 
		// companiesList,
		calcList,
		confirmAccountingClosure,
		handleMassiveExchangeAdjustment,
    	handleMassiveChargeAllocation,
		handleJobComplete,
		progressModalOpen,
		setProgressModalOpen,
		setCurrentJobId,
		currentJobId,
		resultModalOpen,
		setResultModalOpen,
		setChargesResult,
		chargesResult
	} = useFilterBoxAccountingClose();

	const raw = useWatch({ control, name: "company", defaultValue: null }) as unknown;
	
	const companyCode = raw && typeof raw === "object" ? (raw as { value: number }).value : (raw as number | null) ?? undefined;

	return (
		<div className='bg-white w-full'>
			<form
				onSubmit={handleSubmit}
				className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>
				{/* <CustomSelectForms
					name='company'
					control={control}
					options={companiesList}
					label='Seleccione la empresa:'
					width='100%'
					containerClassName='col-span-2 md:col-span-1 xl:col-span-2'
				/> */}
				<div className='col-span-4 flex flex-col md:flex-row justify-start items-start gap-4 w-full'>

					<div className='col-span-2 md:col-span-1'>
						<CustomDatePicker
							name='date'
							label='Período:'
							control={control}
							width='100%'
							view='monthYear'
						/>
					</div>

					<button
						className='w-full lg:w-[200px] h-12 btn-blue'
						disabled={!isValid}
						type='submit'>
						<SearchIcon className='text-white text-[17px]' />
						<span className='block '>Buscar</span>
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue'
						type='button'
						onClick={handleClean}>
						Limpiar
					</button>
				</div>

				{/* <CustomSelectForms
					name='calculation'
					control={control}
					options={calcList}
					label='Cálculo:'
					width='100%'
					containerClassName='col-span-2 md:col-span-1'
				/> */}

				<div className='col-span-2 md:col-span-1 xl:col-span-4 flex flex-col md:flex-row items-center justify-end gap-4 w-full '>
					
					<button
						className='w-full xl:w-[200px] h-12 btn-white-blue'
						disabled={selectRow.length === 0}
						onClick={() => {
							// handleMassiveExchangeAdjustment
							modalExchangeMethods.openModal();
						}}
						type='button'>
						<span className='block'>Ajuste Tipo de Cambio</span>
					</button>

					<button
						className='w-full xl:w-[200px] h-12 btn-white-blue'
						disabled={selectRow.length === 0}
						onClick={handleMassiveChargeAllocation}
						type='button'>
						<span className='block'>Cuentas Inputables</span>
					</button>

					<button
						className='w-full xl:w-[200px] h-12 btn-white-blue'
						disabled={selectRow.length === 0}
						onClick={modalMethods.openModal}
						type='button'>
						<span className='block'>Cierre contable</span>
					</button>
				</div>
				
			</form>
			<CustomModalConfirmation
				onClose={modalMethods.closeModal}
				open={modalMethods.open}
				onConfirm={confirmAccountingClosure}
				title='Generar cierre contable'
				content='¿Está seguro de realizar el cierre contable?'
				question='Una vez confirmado el registro, este no podrá ser modificado. El cierre del caso podrá ser visualizado desde el módulo de asientos contables.'
			/>

			<CustomModalInput
				open={modalExchangeMethods.open}
				onClose={modalExchangeMethods.closeModal}
				title="Ajustes de Tipo de Cambio"
				content="Ingrese el tipo de cambio"
				onConfirm={handleMassiveExchangeAdjustment}
			/>

			<ExchangeAdjustmentProgressModal
				isOpen={progressModalOpen}
				onClose={() => {
					setProgressModalOpen(false);
					setCurrentJobId(null);
				}}
				jobId={currentJobId}
				onComplete={handleJobComplete}
			/>

			<InputableChargesResultModal
				isOpen={resultModalOpen}
				onClose={() => {
					setResultModalOpen(false);
					setChargesResult(null);
				}}
				result={chargesResult}
			/>

		</div>

		
	);
};
