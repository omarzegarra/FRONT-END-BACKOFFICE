import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useCustomerInformation } from './useCustomerInformation';
import { CustomerDetail } from './CustomerDetail';
import { FileIcon } from '@global/icons';
import { CustomerLogsModal } from './CustomerLogsModal';

interface CustomerInformationProps {
	open: boolean;
	onClose: () => void;
}

export const CustomerInformation = ({
	onClose,
	open,
}: CustomerInformationProps) => {
	const { customerData, isFetchingCustoomerData, logsModalMethods } =
		useCustomerInformation();

	return (
		<>
			{logsModalMethods.open && (
				<CustomerLogsModal
					onClose={logsModalMethods.closeModal}
					open={logsModalMethods.open}
				/>
			)}

			<CustomModal
				className='!p-8'
				open={open}
				onClose={onClose}>
				<div className='flex justify-between items-center gap-x-2 mt-10'>
					<h3 className='text-blue-400 font-bold text-xl lg:text-3xl'>
						Información del Cliente
					</h3>

					<button
						className='p-2 bg-blue-100 rounded-[10px]'
						onClick={logsModalMethods.openModal}>
						<FileIcon className='text-sm' />
					</button>
				</div>
				<CustomerDetail
					customer={customerData}
					isFetchingCustoomerData={isFetchingCustoomerData}
				/>
			</CustomModal>
		</>
	);
};
