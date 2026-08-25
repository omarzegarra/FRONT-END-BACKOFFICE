import { Switch } from '@mui/material';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useState } from 'react';
import styled from 'styled-components';

const CustomSwitch = styled(Switch)(({ theme, checked }) => ({
	width: 64,
	height: 24,
	padding: 0,
	'& .MuiSwitch-switchBase': {
		position: 'relative',
		padding: 0,
		'&.Mui-checked': {
			color: '#fff',
			transform: 'translateX(45px)',
			'& + .MuiSwitch-track': {
				opacity: 0,
				backgroundColor: '#000',
			},
		}
	},
	'& .MuiSwitch-thumb': {
		width: 18,
		height: 18,
		backgroundColor: !checked ? '#777EA0' : '#1164E7'
	},
	'& .MuiSwitch-track': {
		opacity: 0,
		backgroundColor: '#000',
		borderRadius: 20
	},
}));

interface Props {
	checked: boolean;
  disabled?: boolean;
  onChange: (newValue: boolean) => void;
  msgConfirmation: string;
}

export const CustomSwitchEnable = ({checked, disabled, onChange, msgConfirmation}: Props) => {
	const [openAlertMessage, setOpenAlertMessage] = useState(false);

	const handleChangeStatus = async () => {
		if (!checked) {
			setOpenAlertMessage(true);
			return;
		}
		
		onChange(false);
	};

	const confirmDisabledStatus = async () => {
		setOpenAlertMessage(false);
		onChange(true);
	};

	const cancelDisabledStatus = () => {
		setOpenAlertMessage(false);
	};

	return (
		<>
			{openAlertMessage && (
				<CustomModal
					open={openAlertMessage}
					onClose={cancelDisabledStatus}>
					<ConfirmationModal
						handleNextStep={confirmDisabledStatus}
						handlePrevStep={() => setOpenAlertMessage(false)}
						message={msgConfirmation}
					/>
				</CustomModal>
			)}

			<div
				className={`
					bg-[#F3F3FA] px-[5px] py-[3px] border-[1.4px] rounded-[20px] 
					${checked ? 'border-blue-200' : 'border-gray-50'} transition-all duration-300 w-fit relative
					${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
					`}>
				<span
					className={`absolute ${checked ? 'left-3 blue-400' : 'right-5 text-gray-50'
						} top-1/2 translate-y-[-50%] font-bold text-xs`}>
					{!checked ? 'No' : 'Si'}
				</span>
				<CustomSwitch
					checked={checked}
					onChange={handleChangeStatus}
					disabled={disabled}
				/>
			</div>
		</>
	);
};
