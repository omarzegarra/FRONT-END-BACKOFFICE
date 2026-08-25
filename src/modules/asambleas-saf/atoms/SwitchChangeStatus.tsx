import { Switch } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useState } from 'react';
import styled from 'styled-components';
import { toast } from 'react-toastify';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { updateSignatureCorporateStatus } from 'modules/customer-registration/modules/signature-management/services/signature-management.service';
import { updateCalQuorumPoder } from '../modules/generacion-cp/service/generador-cp.service';
import { ICartaPoderKeyDto } from '../modules/generacion-cp/interface/generador-cp.interface';
import { queryClient } from '@global/providers';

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
	cpKeys: ICartaPoderKeyDto;
	enableCalQuo: string;
	disabled: boolean
}

export const SwitchChangeStatus = ({ cpKeys, enableCalQuo, disabled }: Props) => {
	const formatStatus = enableCalQuo === 'S' ? true : false;

	const [checked, setChecked] = useState(formatStatus);
	const [openAlertMessage, setOpenAlertMessage] = useState(false);
	const { setLoader } = useLoaderStore();

	const { mutateAsync: updateCalQuoAsync } = useMutation({
		mutationFn: async (enableCalQuo: string) => {
			setLoader(true);
			const data = await updateCalQuorumPoder(cpKeys, enableCalQuo);
			setLoader(false);

			return data;
		},
		onSuccess: () => {
			toast.success('Se actualizó condición de carta poder correctamente.');
			queryClient.invalidateQueries({ queryKey: ['getClientesCartaPoder'] })
		},
	});

	const handleChangeStatus = async () => {
		//console.log('checked', checked);
		if (!checked) {
			setOpenAlertMessage(true);
			return;
		}

		setChecked(true);
		await updateCalQuoAsync('N');
	};

	const confirmDisabledStatus = async () => {
		setChecked(false);
		setOpenAlertMessage(false);
		await updateCalQuoAsync('S');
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
						message={`¿Estás seguro que desea habilitar esta carta poder para cálculo de quorum?`}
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
