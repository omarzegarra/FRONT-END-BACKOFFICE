import { Switch } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useState } from 'react';
import styled from 'styled-components';
import { updateSignatureCorporateStatus } from '../../services/signature-management.service';
import { toast } from 'react-toastify';
import { useLoaderStore } from '@global/store/loader/useLoader';

const CustomSwitch = styled(Switch)(({ theme, checked }) => ({
	width: 128,
	height: 30,
	padding: 0,
	'& .MuiSwitch-switchBase': {
		position: 'relative',
		padding: 0,
		'&.Mui-checked': {
			color: '#fff',
			transform: 'translateX(434%)',
			'& + .MuiSwitch-track': {
				opacity: 0,
				backgroundColor: '#000',
			},
		},
	},
	'& .MuiSwitch-thumb': {
		width: 24,
		height: 24,
		backgroundColor: !checked ? '#777EA0' : '#1164E7',
	},
	'& .MuiSwitch-track': {
		opacity: 0,
		backgroundColor: '#000',
		borderRadius: 20,
	},
}));

interface Props {
	status: string;
	name: string;
	idSigner: string;
}

export const SwitchChangeStatus = ({ status, name, idSigner }: Props) => {
	const formatStatus = status === 'A' ? true : false;

	const [checked, setChecked] = useState(formatStatus);
	const [openAlertMessage, setOpenAlertMessage] = useState(false);
	const { setLoader } = useLoaderStore();

	const { mutateAsync: toggleStatus } = useMutation({
		mutationFn: async (checked: string) => {
			setLoader(true);
			const data = await updateSignatureCorporateStatus({
				idFirmante: idSigner,
				estado: checked,
			});
			setLoader(false);

			return data;
		},
		onSuccess: () => {
			toast.success('Estado actualizado correctamente');
		},
	});

	const handleChangeStatus = async () => {
		if (checked) {
			setOpenAlertMessage(true);
			return;
		}

		setChecked(true);
		await toggleStatus('A');
	};

	const confirmDisabledStatus = async () => {
		setChecked(false);
		setOpenAlertMessage(false);
		await toggleStatus('I');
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
						handlePrevStep={cancelDisabledStatus}
						message={`¿Estás seguro de Inhabilitar la firma de ${name}?`}
					/>
				</CustomModal>
			)}
			<div
				className={`bg-[#F3F3FA] px-[5px] py-[3px] border-[1.4px] rounded-[20px] ${
					checked ? 'border-blue-200' : 'border-gray-50'
				} transition-all duration-300 w-fit relative`}>
				<span
					className={`absolute ${
						checked ? 'left-3 blue-400' : 'right-5 text-gray-50'
					} top-1/2 translate-y-[-50%] font-bold text-xs`}>
					{!checked ? 'Inhabilitado' : 'Habilitado'}
				</span>
				<CustomSwitch
					checked={checked}
					onChange={handleChangeStatus}
				/>
			</div>
		</>
	);
};
