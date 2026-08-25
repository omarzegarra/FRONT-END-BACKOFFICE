'use client';

import { usePaymentApplication } from "./hook/usePaymentApplication";
import { PaymentApplicationDepositDetailsModal } from "./ui/PaymentApplicationDepositDetailsModal";
import { PaymentApplicationFilterBox } from "./ui/PaymentApplicationFilterBox";
import { PaymentApplicationTable } from "./ui/PaymentApplicationTable";

export const PaymentApplicationContainer = () => {
	const {
		control,
		submitFilters,
		handleClean,
		dataTable,
		totalItems,
		totalPages,
		page,
		size,
		setUrlParams,
		isFetchingDataTable,
		detailDeposit,
		openDetailModal,
		closeDetailModal,
		openManageOperation,
	} = usePaymentApplication();

	return (
		<div className='w-full space-y-5 pt-5'>
			<section className='overflow-hidden rounded-[18px] border border-[#C9DCF6] shadow-[0_10px_30px_rgba(17,100,231,0.08)]'>
				<PaymentApplicationFilterBox
					control={control}
					submitFilters={submitFilters}
					handleClean={handleClean}
				/>
			</section>

			<section className='rounded-[18px] border border-[#C9DCF6] bg-[#F1F7FF] p-4 shadow-[0_10px_30px_rgba(17,100,231,0.05)]'>
				<div className='mb-4 flex flex-col gap-3 rounded-[14px] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between'>
					<div>
						<h2 className='text-lg font-semibold text-[#14205B]'>Registro de depósitos bancarios</h2>
						<p className='text-sm text-[#5F7190]'>Gestiona la aplicación de pagos desde cada operación pendiente.</p>
					</div>
					<div className='rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-medium text-[#1164E7]'>
						Total registros: {totalItems}
					</div>
				</div>

				<PaymentApplicationTable
					data={dataTable}
					loading={isFetchingDataTable}
					totalItems={totalItems}
					totalPages={totalPages}
					page={page}
					size={size}
					setUrlParams={setUrlParams}
					onViewDeposit={openDetailModal}
					onManagePayment={openManageOperation}
				/>
			</section>

			<PaymentApplicationDepositDetailsModal
				open={!!detailDeposit}
				onClose={closeDetailModal}
				deposit={detailDeposit}
			/>
		</div>
	);
};