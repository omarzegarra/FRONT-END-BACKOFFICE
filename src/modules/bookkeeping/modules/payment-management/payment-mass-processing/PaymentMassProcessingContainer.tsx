'use client';

import { CustomModal } from "@ui/CustomModal/CustomModal";
import { usePaymentMassProcessing } from "./hooks/usePaymentMassProcessing";
import { PaymentMassProcessingBulkUploadModal } from "./ui/PaymentMassProcessingBulkUploadModal";
import { PaymentMassProcessingFilterBox } from "./ui/PaymentMassProcessingFilterBox";
import { PaymentMassProcessingTable } from "./ui/PaymentMassProcessingTable";
import { WarningIcon } from "@global/icons";
import { ButtonSpinner } from "@ui/Atoms/ButtonSpinner/ButtonSpinner";

export const PaymentMassProcessingContainer = () => {
	const {
		control,
		selectedRows,
		bancos,
		cuentas,
		isLoadingBancos,
		isLoadingCuentas,
		handleSubmitFilters,
		handleClean,
		handleGenerateReport,
		handleOpenUploadModal,
		handleCloseUploadModal,
		handleUploadMassive,
		handleToggleUsarPlantillaActual,
		handleAppendBulkUploadFiles,
		handleRemoveBulkUploadFile,
		handleOpenDeleteModal,
		handleCloseDeleteModal,
		handleDeleteOperations,
		handleOpenSyncModal,
		handleCloseSyncModal,
		handleSyncOperations,
		page,
		size,
		totalItems,
		totalPages,
		dataTable,
		handleToggleRow,
		handleToggleAll,
		setUrlParams,
		isFetchingDataTable,
		isGeneratingReport,
		deleteModal,
		syncModal,
		uploadModal,
		bulkUploadFiles,
		usarPlantillaActual,
		acceptedUploadFormatsLabel,
		isUploadSelectionReady,
		isUploadPdfOnly,
		isDeletingOperations,
		isSyncingOperations,
		isUploadingMassive,
	} = usePaymentMassProcessing();

	return (
		<div className='w-full space-y-5 pt-5'>
			<PaymentMassProcessingFilterBox
				control={control}
				submitFilters={handleSubmitFilters}
				handleClean={handleClean}
				handleGenerateReport={handleGenerateReport}
				handleOpenUploadModal={handleOpenUploadModal}
				bancos={bancos}
				cuentas={cuentas}
				isLoadingBancos={isLoadingBancos}
				isLoadingCuentas={isLoadingCuentas}
				isGeneratingReport={isGeneratingReport}
			/>

			<section className='space-y-4 rounded-[20px] border border-[#E7EEF9] bg-[#F7F8FE] p-4 shadow-[0_8px_24px_rgba(17,100,231,0.04)]'>
				{selectedRows.length > 0 && (
					<div className='flex flex-col gap-4 rounded-[16px] border border-[#E7EEF9] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between'>
						<p className='text-[16px] font-medium text-[#14205B]'>
							{selectedRows.length} registros
						</p>
						<div className='flex flex-col gap-3 sm:flex-row'>
							<button
								type='button'
								onClick={handleOpenDeleteModal}
								className='inline-flex h-[40px] min-w-[170px] items-center justify-center rounded-[10px] border border-[#FF4D6D] px-5 text-base font-semibold text-[#FF2D55] transition hover:bg-[#FFF1F4]'
							>
								Eliminar
							</button>
							<button
								type='button'
								onClick={handleOpenSyncModal}
								className='inline-flex h-[40px] min-w-[170px] items-center justify-center rounded-[10px] bg-[#1164E7] px-5 text-base font-semibold text-white transition hover:bg-[#0E57CB]'
							>
								Sincronizar
							</button>
						</div>
					</div>
				)}

				<PaymentMassProcessingTable
					data={dataTable}
					selectedRows={selectedRows}
					onToggleRow={handleToggleRow}
					onToggleAll={handleToggleAll}
					isLoading={isFetchingDataTable}
					page={page}
					size={size}
					totalItems={totalItems}
					totalPages={totalPages}
					setUrlParams={setUrlParams}
				/>
			</section>

			<PaymentMassProcessingBulkUploadModal
				open={uploadModal.open}
				onClose={handleCloseUploadModal}
				control={control}
				bancos={bancos}
				cuentas={cuentas}
				isLoadingBancos={isLoadingBancos}
				isLoadingCuentas={isLoadingCuentas}
				usarPlantillaActual={usarPlantillaActual}
				onToggleUsarPlantillaActual={handleToggleUsarPlantillaActual}
				files={bulkUploadFiles}
				onAppendFiles={handleAppendBulkUploadFiles}
				onRemoveFile={handleRemoveBulkUploadFile}
				onSubmit={handleUploadMassive}
				isPending={isUploadingMassive}
				isSelectionReady={isUploadSelectionReady}
				acceptedExtensionsLabel={acceptedUploadFormatsLabel}
				isPdfOnly={isUploadPdfOnly}
			/>

			<CustomModal
				open={deleteModal.open}
				onClose={handleCloseDeleteModal}
				width='480px'
				className='rounded-[28px] px-8 py-10'
			>
				<div className='flex flex-col items-center text-center'>
					<WarningIcon className='!text-[72px] !text-[#F04D43]' />
					<h3 className='mt-5 text-[40px] font-semibold leading-none text-[#1C2D6B]'>Eliminar operaciones</h3>
					<p className='mt-6 text-[18px] text-[#1C2D6B]'>
						{`Se eliminará ${selectedRows.length} registro${selectedRows.length === 1 ? '' : 's'} seleccionado${selectedRows.length === 1 ? '' : 's'}. Esta acción no se puede deshacer.`}
					</p>
					<div className='mt-10 grid w-full max-w-[600px] grid-cols-1 gap-5 lg:grid-cols-2'>
						<button
							type='button'
							onClick={handleCloseDeleteModal}
							disabled={isDeletingOperations}
							className='h-[64px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-[18px] font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF] disabled:cursor-not-allowed disabled:opacity-60'
						>
							Cancelar
						</button>
						<button
							type='button'
							onClick={() => void handleDeleteOperations()}
							disabled={isDeletingOperations}
							className='flex h-[64px] items-center justify-center gap-2 rounded-[14px] bg-[#F04D43] px-6 text-[18px] font-semibold text-white transition hover:bg-[#D63C33] disabled:cursor-not-allowed disabled:bg-[#F9A9A5]'
						>
							{isDeletingOperations && <ButtonSpinner />}
							<span>{isDeletingOperations ? 'Eliminando...' : 'Eliminar'}</span>
						</button>
					</div>
				</div>
			</CustomModal>

			<CustomModal
				open={syncModal.open}
				onClose={handleCloseSyncModal}
				width='480px'
				className='rounded-[28px] px-8 py-10'
			>
				<div className='flex flex-col items-center text-center'>
					<WarningIcon className='!text-[72px] !text-[#1164E7]' />
					<h3 className='mt-5 text-[40px] font-semibold leading-none text-[#1C2D6B]'>Sincronizar operaciones</h3>
					<p className='mt-6 text-[18px] text-[#1C2D6B]'>
						{`Se sincronizarán ${selectedRows.length} registro${selectedRows.length === 1 ? '' : 's'} seleccionado${selectedRows.length === 1 ? '' : 's'}. ¿Desea continuar?`}
					</p>
					<div className='mt-10 grid w-full max-w-[600px] grid-cols-1 gap-5 lg:grid-cols-2'>
						<button
							type='button'
							onClick={handleCloseSyncModal}
							disabled={isSyncingOperations}
							className='h-[64px] rounded-[14px] border border-[#1164E7] bg-white px-6 text-[18px] font-semibold text-[#1164E7] transition hover:bg-[#F3F8FF] disabled:cursor-not-allowed disabled:opacity-60'
						>
							Cancelar
						</button>
						<button
							type='button'
							onClick={() => void handleSyncOperations()}
							disabled={isSyncingOperations}
							className='flex h-[64px] items-center justify-center gap-2 rounded-[14px] bg-[#1164E7] px-6 text-[18px] font-semibold text-white transition hover:bg-[#0E57CB] disabled:cursor-not-allowed disabled:bg-[#B4C9EB]'
						>
							{isSyncingOperations && <ButtonSpinner />}
							<span>{isSyncingOperations ? 'Sincronizando...' : 'Sincronizar'}</span>
						</button>
					</div>
				</div>
			</CustomModal>
		</div>
	);
};