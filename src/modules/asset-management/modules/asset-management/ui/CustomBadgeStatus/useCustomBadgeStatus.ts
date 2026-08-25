import { useModal } from '@global/hooks/useModal';
import { MouseEvent, useState } from 'react';
import { ChangeStatusAssetManagementRequest } from '../../interface/asset-management.interface';
import { changeStatusAssetManagement } from '../../services/asset-management.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { toast } from 'react-toastify';
import { useQueryParamsAssetStore } from '../../store/useQueryParamsAssetStore';

interface CustomBadgeStatusProps {
	status: string;
	patrimonyCode?: string;
	isDocument?: boolean;
}

export const useCustomBadgeStatus = ({ status, patrimonyCode, isDocument }: CustomBadgeStatusProps) => {
	const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
	const [currentStatus, setCurrentStatus] = useState(status);
	const [selectedStatus, setSelectedStatus] = useState('');
	const showStatusPopupModal = useModal();
	const showConfirmationModal = useModal();

	const setLoader = useLoaderStore((state) => state.setLoader);
	const queryClient = useQueryClient();
	const urlParams = useQueryParamsAssetStore((state) => state.urlParams);
	const bodyRequest = useQueryParamsAssetStore((state) => state.bodyRequest);

	const NORMALIZE_STATUS: Record<string, string> = {
		RESTITUCION: "LIQUIDADO",
		REVERSION: "LIQUIDADO",
	};

	const { mutateAsync: changeStatus } = useMutation({
		mutationFn: (body: ChangeStatusAssetManagementRequest) => {
			setLoader(true);
			return changeStatusAssetManagement(body);
		},
		onSuccess: (data) => {
			setCurrentStatus(selectedStatus);
			toast.success(data.message);
			queryClient.invalidateQueries({
				queryKey: ["get-patrimonies-list-asset-management", { urlParams, bodyRequest }]
			});
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const getStyle = (statusToCheck = status) => {
		switch (statusToCheck) {
			case 'ACTIVO':
				return 'bg-green-200 text-green-800';
			case 'OPERATIVO':
				return 'bg-yellow-100 text-yellow-800';
			case 'REGISTRADO':
				return 'text-blue-600 bg-blue-100';
			case 'LIQUIDADO':
			case 'RESTITUCION':
			case 'REVERSION':
				return 'bg-gray-150 text-gray-800';
			default:
				return 'bg-gray-150 text-gray-800';
		}
	};


	const handleStatusSelect = (newStatus: string) => {
		setSelectedStatus(newStatus);
		if (currentStatus === newStatus) return;
		showStatusPopupModal.closeModal();
		showConfirmationModal.openModal();
	};

	const confirmStatusChange = () => {
		const internalStatus = NORMALIZE_STATUS[selectedStatus] ?? selectedStatus;

		changeStatus({
			subCodes: [patrimonyCode],
			newStatus: internalStatus,
			companyId: Number(bodyRequest.company)
		});
		showConfirmationModal.closeModal();
	};

	const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(e.currentTarget);
		showStatusPopupModal.openModal();
	};

	const id = showStatusPopupModal.open ? 'simple-popover' : undefined;

	return {
		selectedStatus,
		setSelectedStatus,
		showStatusPopupModal,
		showConfirmationModal,
		anchorEl,
		setAnchorEl,
		currentStatus,
		setCurrentStatus,
		getStyle,
		handleStatusSelect,
		confirmStatusChange,
		handleClick,
		id
	};
};
