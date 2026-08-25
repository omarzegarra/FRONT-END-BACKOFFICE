import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomerData } from "../../interface/response-customer.interface";
import { BadgeStatusRow } from '../BadgeStatusRow/BadgeStatusRow';
import { formatCustomerManageViewChatAdapter } from '../../adapter/format-customer-manage-view-chat.adapter';
import { useSteps } from '@global/hooks/useSteps';
import { NewCommentForm } from './NewCommentForm';
import { ViewChatActions } from './ViewChatActions';
import { useModal } from '@global/hooks/useModal';
import { ModalAlertCloseMD } from './ModalAlertCloseMD';
import { useCustomerManageTable } from '../CustomerManageTable/useCustomerManageTable';

interface Props {
	open: boolean;
	onClose: () => void;
	data: CustomerData;
}

export const ModalViewChat = ({ onClose, data, open }: Props) => {
	const formatTable = formatCustomerManageViewChatAdapter(data);
	const { handleNextStep, step } = useSteps();
	const modalAlertMethods = useModal();
	const { handleCloseConversation } = useCustomerManageTable();

	const getFooter = () => {
		if (step === 0) {
			return (
				<ViewChatActions
					onOpenAlert={modalAlertMethods.openModal}
					handleNextStep={handleNextStep}
				/>
			);
		}
		return (
			<NewCommentForm
				onClose={onClose}
				onOpenAlert={modalAlertMethods.openModal}
			/>
		);
	};

	return (
		<CustomModal
			onClose={onClose}
			open={open}>
			<ModalAlertCloseMD
				onClose={modalAlertMethods.closeModal}
				onConfirm={() => {
					handleCloseConversation(data.sessionId);
					modalAlertMethods.closeModal();
					onClose();
				}}
				open={modalAlertMethods.open}
			/>

			<div className='flex items-center mb-[21px] mt-[24px]'>
				<h3 className='font-medium text-2xl text-blue-400 lg:text-3xl'>
					Ver chat
				</h3>
			</div>
			<div className='w-full text-blue-400'>
				<div className='flex flex-col gap-4'>
					<div className='flex items-center justify-between mb-3'>
						<span className='text-base sm:text-lg font-medium'>Estado</span>
						<BadgeStatusRow status={data.state} />
					</div>

					{formatTable.map((item, index) => (
						<div
							className='flex items-center justify-between text-sm sm:text-base'
							key={index}>
							<span className='font-medium'>{item.label}</span>
							<span>{item.value}</span>
						</div>
					))}
				</div>

				<div className='flex flex-col gap-2 mt-6'>
					<div className='flex items-center justify-between mb-3'>
						<span className='text-base sm:text-lg font-medium'>
							Conversaciones
						</span>
					</div>

					<div className='max-h-64 overflow-y-auto pr-2 p-3 rounded-lg bg-gray-100/80'>
						<ul className='flex flex-col gap-2 text-xs sm:text-sm'>
							{data.comments.map((item, index) => (
								<li
									key={index}
									className='p-2 rounded-lg bg-white/70'
								>
									<span className='font-medium block'>
										{item.createdBy} ({item.created}):
									</span>
									<span className='block'>{item.comment}</span>
								</li>
							))}
						</ul>
					</div>
				</div>


				{getFooter()}
			</div>
		</CustomModal>
	);
};
