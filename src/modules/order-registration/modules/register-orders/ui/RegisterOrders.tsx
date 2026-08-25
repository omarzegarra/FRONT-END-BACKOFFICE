import { useRegisterOrders } from '../provider/RegisterOrdersProvider';
import { FilterRegisterOrders } from './components/HeaderRegisterOrders/FilterRegisterOrders';
import { ModalCancelOrder } from './components/ModalCancelOrder/ModalCancelOrder';
import { ModalDetailOrder } from './components/ModalDetailOrder/ModalDetailOrder';
import { ModalManageOrder } from './components/ModalManageOrder/ModalManageOrder';
import { ModalMassRegistration } from './components/ModalMassRegistration/ModalMassRegistration';
import { TableRegisterOrders } from './components/TableRegisterOrders/TableRegisterOrders';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

export const RegisterOrders = () => {
	const {
		modalMassRegistration,
		modalManageOrder,
		modalDetailsOrder,
		modalCancelOrder,
		setOrder,
	} = useRegisterOrders();

	const openRegisterOrderModal = () => {
		setOrder(null);
		modalManageOrder.openModal();
	};

	return (
		<>
			{modalMassRegistration.open && (
				<ModalMassRegistration
					isOpen={modalMassRegistration.open}
					onClose={modalMassRegistration.closeModal}
				/>
			)}
			{modalManageOrder.open && (
				<ModalManageOrder
					isOpen={modalManageOrder.open}
					onClose={modalManageOrder.closeModal}
				/>
			)}
			{modalDetailsOrder.open && (
				<ModalDetailOrder
					isOpen={modalDetailsOrder.open}
					onClose={modalDetailsOrder.closeModal}
				/>
			)}
			{modalCancelOrder.open && (
				<ModalCancelOrder
					isOpen={modalCancelOrder.open}
					onClose={modalCancelOrder.closeModal}
				/>
			)}
			<div className='flex flex-col gap-8'>
				<FilterRegisterOrders />
				<div className='flex items-center justify-between'>
					<div className='flex flex-col gap-1'>
						<h2 className='text-[#14205B] font-medium text-lg'>
							Bandeja de registro de ordenes
						</h2>
						<span className='text-gray-500 text-sm'>
							Aquí podrás darle seguimiento y gestionar tus ordenes.
						</span>
					</div>
					<CustomButton
						variant='primary'
						sizes='sm'
						type='button'
						className='min-w-[180px] gap-x-2.5'
						onClick={openRegisterOrderModal}>
						<p className='text-xl font-book'>+</p>
						Ingresar orden
					</CustomButton>
				</div>
				<TableRegisterOrders />
			</div>
		</>
	);
};
