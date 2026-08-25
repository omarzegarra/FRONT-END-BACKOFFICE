import { AddSquareIcon, MaximizeIcon, SearchIcon } from '@global/icons';
import { useFilterBoxAssetManagement } from './useFilterBoxAssetManagement';
import { HeaderTableAssetManagement } from '../HeaderTableAssetManagement/HeaderTableAssetManagement';
import { ModalNewRegisterAsset } from '../ModalNewRegisterAsset/ModalNewRegisterAsset';
import { ModalRegisterMassive } from '../ModalRegisterMassive/ModalRegisterMassive';
import { useWatch } from 'react-hook-form';
import { ModalMassiveProgress } from '../ModalMassiveProgress/ModalMassiveProgress';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';

export const FilterBoxAssetManagement = () => {
	const {
		control,
		handleSubmit,
		isValid,
		newRegisterModalMethods,
		registerMassiveModalMethods,
		handleRegisterMassive,
		companiesList,
		handleClean,
		progressOpen,
		progressBatchId,
		handleCloseProgress,
		fetchBatchResult,
		handleDownloadReportPdf,
		handleDownloadReportExcel,
		handleDownloadReportExcelAll,
		hasSelection,
		handleExcuteCambioMasivo,

		filteredCompanies,
		isFetchingCompanies,
		handleSearchCompanies,
		isSearching,
		searchTerm,
	} = useFilterBoxAssetManagement();

	const raw = useWatch({ control, name: "company", defaultValue: null }) as unknown;

	const companyCode = raw && typeof raw === "object" ? (raw as { value: number }).value : (raw as number | null) ?? undefined;

	return (
		<div className='bg-white w-full'>
			{newRegisterModalMethods.open && (
				<ModalNewRegisterAsset
					open={newRegisterModalMethods.open}
					onClose={newRegisterModalMethods.closeModal}
					companyCode={companyCode}
				/>
			)}

			<ModalRegisterMassive
				open={registerMassiveModalMethods.open}
				onClose={registerMassiveModalMethods.closeModal}
				onSubmit={handleRegisterMassive}
			/>

			<ModalMassiveProgress
				open={progressOpen}
				onClose={handleCloseProgress}
				batchId={progressBatchId}
				fetchResult={fetchBatchResult}
			/>

			<form
				onSubmit={handleSubmit}
				className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl">

				<div className="w-full md:flex-1 min-w-0">
					<div className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
						<CustomSearchInput
							name={`company`}
							control={control}
							width="100%"
							options={searchTerm.length >= 2 ? filteredCompanies : companiesList}
							onSearch={handleSearchCompanies}
							loading={isSearching || isFetchingCompanies}
							placeholder="Digite nombre de la empresa"
						/>
					</div>
				</div>

				<div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

					<button
						className='w-full lg:w-[200px] h-12 btn-blue'
						type='submit'
						disabled={!isValid}>
						<SearchIcon className='text-white text-[17px]' />
						<span className='block'>Buscar</span>
					</button>

					<button
						className='w-full lg:w-[200px] h-12 btn-white-blue'
						type='button'
						onClick={handleClean}>
						Limpiar
					</button>

					<button
						className="w-full md:w-[200px] h-12 btn-white-blue flex items-center gap-2"
						type="button"
						onClick={newRegisterModalMethods.openModal}
						disabled={!companyCode}
					>
						<AddSquareIcon />
						Registro nuevo
					</button>

					<button
						className="w-full md:w-[200px] h-12 btn-white-blue flex items-center gap-2"
						type="button"
						onClick={registerMassiveModalMethods.openModal}
						disabled={!companyCode}
					>
						<MaximizeIcon />
						Registro masivo
					</button>

				</div>
				
			</form>

			<HeaderTableAssetManagement
				onOpenReportPdf={handleDownloadReportPdf}
				onOpenReportExcel={handleDownloadReportExcel}
				onExcuteCambioMasivo={handleExcuteCambioMasivo}
				disable={!companyCode}
				hasSelection={hasSelection}
				onOpenReportExcelAll={handleDownloadReportExcelAll}
			/>
		</div>
	);
};
