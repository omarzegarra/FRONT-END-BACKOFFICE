import { ArrowDownIcon } from '@global/icons';
import { useCustomBadgeStatus } from './useCustomBadgeStatus';
import { ChangeStatusModal } from './ChangeStatusModal';
import { CustomPopoverChangeStatus } from './CustomPopoverChangeStatus';

interface Props {
	status: string;
	isEdit?: boolean;
	patrimonyCode?: string;
	className?: string;
	isDocument?: boolean;
}
 
export const CustomBadgeStatus = ({
	status,
	isEdit,
	patrimonyCode,
	className,
	isDocument
}: Props) => {
	const {
		id,
		anchorEl,
		confirmStatusChange,
		getStyle,
		handleClick,
		handleStatusSelect,
		showConfirmationModal,
		showStatusPopupModal,
	} = useCustomBadgeStatus({
		status,
		patrimonyCode,
		isDocument
	});

	const resolvedStatus = status === 'OPERATIVO' && isDocument === false ? 'OPERATIVO SIN DOCUMENTO' : status;

	return (
		<div className='flex items-center gap-4'>
			<div
				className={
					`w-fit px-6 py-2 rounded-md gap-2 
					${getStyle(status)} text-sm font-medium
					${className ?? ''}`
				}>
				<span>{resolvedStatus}</span>
			</div>

			{isEdit && (
				<button
					aria-describedby={id}
					onClick={handleClick}>
					<ArrowDownIcon />
				</button>
			)}

			{showStatusPopupModal.open && (
				<CustomPopoverChangeStatus
					id={id}
					status={status}
					anchorEl={anchorEl}
					getStyle={getStyle}
					handleStatusSelect={handleStatusSelect}
					showStatusPopupModal={showStatusPopupModal}
				/>
			)}

			<ChangeStatusModal
				confirmStatusChange={confirmStatusChange}
				showConfirmationModal={showConfirmationModal}
			/>
		</div>
	);
};
