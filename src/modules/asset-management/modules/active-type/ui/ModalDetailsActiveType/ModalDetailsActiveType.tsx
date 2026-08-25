import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { formatDetailActiveTypeAdapter } from '../../adapter/format-detail-active-type.adapter';
import { ITypePatrimonies } from '../../interface/type-patrimonies.interface';

interface Props {
	open: boolean;
	onClose: () => void;
	data?: ITypePatrimonies;
	onEdit?: (data: ITypePatrimonies) => void;
}

export const ModalDetailsActiveType = ({
	onClose,
	open,
	data,
	onEdit,
}: Props) => {
	const activeTypeData = formatDetailActiveTypeAdapter(data);

	const handleEdit = () => {
		onEdit?.(data);
		onClose();
	};

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className="flex flex-col gap-4 overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]">
				<h3 className='font-medium text-xl lg:text-3xl'>Detalle</h3>
				<div className='flex flex-col gap-3'>
					{activeTypeData.map((item, index) => (
						<div
							className='flex items-center justify-between text-sm sm:text-base'
							key={index}>
							<span className='font-medium'>{item.label}</span>
							<span>{item.value}</span>
						</div>
					))}
				</div>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton onClick={handleEdit}>Editar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
