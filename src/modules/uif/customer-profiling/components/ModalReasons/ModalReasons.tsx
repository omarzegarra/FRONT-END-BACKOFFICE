import { WarningIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onClose: () => void;
}

export const ModalReasons = ({ onClose, open }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400'>
				<WarningIcon
					fill='#F1E01B'
					sx={{ fontSize: '50px' }}
				/>

				<h3 className='font-medium text-lg lg:text-xl'>Motivos</h3>

				<p className='text-base lg:text-lg'>
					Persona expuesta políticamente (PEP)
				</p>

				<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						type='button'
						variant='outline'>
						Desaprobar
					</CustomButton>
					<CustomButton type='button'>Aprobar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
