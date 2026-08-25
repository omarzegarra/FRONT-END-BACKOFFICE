'use client';


import { RegisterNewValue } from '../RegisterNewValue/RegisterNewValue';
import { EditLetterModal } from './EditLetterModal';
import { useEditLetterForm } from './useEditLetterForm';
import { ModalReports } from 'modules/values/components/ModalReports/ModalReports';
import { InfoBadge } from './InfoBadge';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { BackButtonEditForm } from './BackButtonEditForm';
import { LetterInstructionMapper } from 'modules/values/interfaces/response/register-letter-instruction.interface';
import { formatEditLetterInfoBadge } from '../../../adapter/format-edit-letter-info-badge';

interface Props {
	data: LetterInstructionMapper;
}

export const EditLetterForm = ({ data }: Props) => {
	const {
		handleToggleModal,
		openModal,
		handleToggleModalReport,
		openModalReport,
		redirectToLetter,
	} = useEditLetterForm();

	const dataBadgeInfo = formatEditLetterInfoBadge(data);

	return (
		<div className='bg-white p-4 rounded-b-[10px] shadow-md px-[26px] py-[31px]'>
			<EditLetterModal
				data={data}
				onClose={handleToggleModal}
				open={openModal}
			/>

			<ModalReports
				data={data}
				handleClose={handleToggleModalReport}
				open={openModalReport}
			/>

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-black gap-x-4 gap-y-[35px] text-sm relative'>
				<BackButtonEditForm onClick={redirectToLetter} />

				{dataBadgeInfo.map((item, index) => (
					<InfoBadge
						key={index}
						name={item.name}
						value={item.value}
					/>
				))}

				<div className='flex flex-col items-center gap-y-4 sm:gap-x-4 sm:flex-row'>
					<CustomButton
						sizes='sm'
						variant='report'
						className='w-full sm:w-[163px]'
						onClick={handleToggleModalReport}>
						Informar
					</CustomButton>
					<CustomButton
						sizes='sm'
						variant='edit'
						className='w-full sm:w-[163px]'
						onClick={handleToggleModal}>
						Editar
					</CustomButton>
				</div>
			</div>
			<RegisterNewValue />
		</div>
	);
};
