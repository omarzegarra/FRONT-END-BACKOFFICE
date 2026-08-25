import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { AntSwitch } from '@ui/Atoms/Switch/CustomAntSwitch';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import React, { useState } from 'react';
import { updateQuestionsFrequent } from '../../services/services-question.service';

interface Props {
	status: boolean;
	id: number;
}

export const CustomSwitchFaqQuestions = ({ status, id }: Props) => {

	const [checked, setChecked] = useState(status);
	const [openAlertMessage, setOpenAlertMessage] = useState(false);

	const handleChangeStatus = async () => {
		if (checked) {
			setOpenAlertMessage(true);
			return;
		} else {
			updateQuestionsFrequent(id, { isFrequent: true });
		}

		setChecked(true);
	};

	const confirmDisabledStatus = async () => {
		setChecked(false);
		setOpenAlertMessage(false);
		updateQuestionsFrequent(id, { isFrequent: false });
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
						title='¿Estás seguro que quieres modificar la pregunta?'
						message={`Esta pregunta dejara de ser frecuente en el chatbot. Podrás activarla en cualquier momento.`}
					/>
				</CustomModal>
			)}
			<div className={`w-fit`}>
				<AntSwitch
					checked={checked}
					onChange={handleChangeStatus}
				/>
				<span className={` text-blue-400 font-medium text-xs`}>
					{!checked ? 'Normal' : 'Frecuente'}
				</span>
			</div>
		</div>
	);
};
