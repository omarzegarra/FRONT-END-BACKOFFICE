import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface ICustomModalReportProps {
	onClose: () => void;
	onSubmit: () => void;
	open: boolean;
	title?: string;
	desc?: string;
}

export const CustomModalReport = ({
	onClose,
	onSubmit,
	open,
	desc,
	title,
}: ICustomModalReportProps) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}
			width='400px'>
			<div className='flex items-center flex-col gap-8 text-[#14205B] pt-10'>
				<div className='space-y-4'>
					<h2 className='text-2xl sm:text-3xl font-medium text-center'>
						{title}
					</h2>
					<p className='text-center text-base sm:text-lg'>{desc}</p>
				</div>

				<div className='space-y-2 w-full'>
					<CustomButton
						className='w-full'
						onClick={onSubmit}>
						Continuar
					</CustomButton>
					<CustomButton
						variant='link-sencondary'
						className='w-full'
						onClick={onClose}>
						Cancelar
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
