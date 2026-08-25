import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { AntSwitch } from '@ui/Atoms/Switch/CustomAntSwitch';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import React, { useState } from 'react';
import { activedQuestions } from '../../services/services-question.service';

interface Props {
	status: boolean;
	id: number;
}

export const CustomSwitchStateQuestions = ({ status, id }: Props) => {

	const [checked, setChecked] = useState(status);
	const [openAlertMessage, setOpenAlertMessage] = useState(false);

	const handleChangeStatus = async () => {
		if (checked) {
			setOpenAlertMessage(true);
			return;
		}else{
			activedQuestions(id, true);
		}

		setChecked(true);
	};

	const confirmDisabledStatus = async () => {
		setChecked(false);
		setOpenAlertMessage(false);
		activedQuestions(id, false);
	};

	const cancelDisabledStatus = () => {
		setOpenAlertMessage(false);
	};

	return (
		<div className='flex items-center justify-center'>
			{openAlertMessage && (
				<CustomModal
					open={openAlertMessage}
					onClose={cancelDisabledStatus}>
					<ConfirmationModal
						handleNextStep={confirmDisabledStatus}
						handlePrevStep={cancelDisabledStatus}
						title='¿Estás seguro de archivar esta pregunta?'
						message={`Esta pregunta será archivada y dejará de estar disponible en el chatbot. Podrás activarla en cualquier momento.`}
					/>
				</CustomModal>
			)}
			<div className={`w-fit`}>
				<AntSwitch
					checked={checked}
					onChange={handleChangeStatus}
				/>
				<span className={` text-blue-400 font-medium text-xs`}>
					{!checked ? 'Archivado' : 'Activo'}
				</span>
			</div>
		</div>
	);
};
