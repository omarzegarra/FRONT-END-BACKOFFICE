import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ButtonActionBoardApproval } from '../../modules/table-approval/ui/components/ButtonActionBoardApproval';

interface IFilterApprovalProps {
	control: any;
	handleSubmit: (e: React.FormEvent) => void;
	orderStatusList: Array<{ value: string; label: string }>;
	isFetchingOrderStatus: boolean;
	isValid: boolean;
	items: any[];
	reset: () => void;
	openModalMultipleManagement: (action: 'approve' | 'reject') => void;
}

export const FilterBaseApproval = ({
	items,
	openModalMultipleManagement,
	control,
	handleSubmit,
	isFetchingOrderStatus,
	isValid,
	orderStatusList,
	reset
}: IFilterApprovalProps) => {
	return (
		<div className='bg-white rounded-[10px] w-full px-[15px] py-4 lg:px-[26px]'>
			<form
				className='flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-center'
				onSubmit={handleSubmit}>
				<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 lg:w-[800px]'>
					<CustomSelectForms
						control={control}
						name='status'
						options={orderStatusList}
						label='Estado'
						width='100%'
						disabled={orderStatusList.length === 0}
						isLoading={isFetchingOrderStatus}
					/>
					<CustomButton
						type='submit'
						variant='primary'
						sizes='sm'
						className='!text-base h-full'
						disabled={!isValid}>
						Buscar
					</CustomButton>
					<CustomButton
						type='button'
						variant='outline'
						sizes='sm'
						className='!text-base h-full'
						onClick={reset}>
						Limpiar
					</CustomButton>
				</div>
				{items.length > 1 && (
					<div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
						<ButtonActionBoardApproval
							onClick={() => openModalMultipleManagement('approve')}
							typeButtonAction='approve'
						/>
						<ButtonActionBoardApproval
							onClick={() => openModalMultipleManagement('reject')}
							typeButtonAction='reject'
						/>
					</div>
				)}
			</form>
		</div>
	);
};
