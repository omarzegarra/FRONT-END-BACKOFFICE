import { useVirtualizedRows } from '@global/hooks/useVirtualizedRows';
import { useModal } from '@global/hooks/useModal';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPatrimoniesListAssetManagement } from '../../services/asset-management.service';
import { useState } from 'react';
import { IPatrimonyItem } from '../../interface/asset-management.interface';
import { useQueryParamsAssetStore } from '../../store/useQueryParamsAssetStore';
import { useRowSelectStore } from '../../store/useRowSelectStore';
import { useRowSelect } from '@global/providers/RowSelectProvider';
import { useLoaderStore } from '@global/store/loader/useLoader';
 
export const useAssetManagementTable = () => { 
	const [patrimonySelected, setPatrimonySelected] = useState(null);
	const [idPatrimonySelected, setIdPatrimonySelected] = useState(null);
	const [documentoInicial, setDocumentoInicial] = useState<boolean>(false);
	const [isoCurrencySelected, setisoCurrencySelected] = useState(null);
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const setLoader = useLoaderStore((state) => state.setLoader);
	

	const setUrlParams = useQueryParamsAssetStore((state) => state.setUrlParams);
	const urlParams = useQueryParamsAssetStore((state) => state.urlParams);
	const bodyRequest = useQueryParamsAssetStore((state) => state.bodyRequest);
	const companyCode = Number(bodyRequest.company);

	const queryClient = useQueryClient();

	const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
		queryKey: ["get-patrimonies-list-asset-management", { urlParams, bodyRequest }],
		queryFn: async () => {
			const raw = await getPatrimoniesListAssetManagement({
				page: urlParams.page,
				size: urlParams.size,
				companyCode: +bodyRequest.company,
			});
			setTotalElements(raw.data.pagination.totalItems);
			setTotalPages(raw.data.pagination.totalPages);
			return raw.data.items;
		},
		enabled: !!bodyRequest.company,
		initialData: []
	});
 
	const refresh = () => {
		queryClient.invalidateQueries({
			queryKey: ["get-patrimonies-list-asset-management"],
		});
	};


	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 200,
	});

	const modalMethodsDetails = useModal();
	const modalMethodsTasacion = useModal();
	const modalMethodsRegularizacion = useModal();
	const { selectRow, resetSelectRow } = useRowSelect();

	const [assetToEdit, setAssetToEdit] = useState<any>(null);

	const editModalMethods = {
		open: !!assetToEdit,
		openModal: (row: any) => {
			setLoader(true);
			queryClient.invalidateQueries({
				queryKey: ["asset-registration-show-update", row.id, companyCode]
			});
			setAssetToEdit(row);
		},
		closeModal: () => setAssetToEdit(null),
	};

	const handleOpenMethodDetails = (data?: IPatrimonyItem) => {
		modalMethodsDetails.openModal();
		setPatrimonySelected(data);
	};

	const handleOpenMethodTasacion = (patrimonyId?: string, iso?: string) => {
		modalMethodsTasacion.openModal();
		setIdPatrimonySelected(patrimonyId);
		setisoCurrencySelected(iso);
	}

	const handleOpenMethodRegularizacion = (patrimonyId?: string, documentoInicial?: boolean) => {
		modalMethodsRegularizacion.openModal();
		setIdPatrimonySelected(patrimonyId);
		setDocumentoInicial(documentoInicial || false);
	}

	const handleCloseMethodRegularizacion = () => {
		modalMethodsRegularizacion.closeModal();
		setPatrimonySelected(null);
	}

	const handleCloseMethodTasacion = () => {
		modalMethodsTasacion.closeModal();
		setPatrimonySelected(null);
	}

	const handleCloseMethodDetails = () => {
		modalMethodsDetails.closeModal();
		setPatrimonySelected(null);
	};

	const selectedAssets = useRowSelectStore((s) => s.selectedAssets);
	const toggleSelectAsset = useRowSelectStore((s) => s.toggleSelectAsset);
	const clearSelectedAssets = useRowSelectStore((s) => s.clearSelectedAssets);
	const hasSelection = useRowSelectStore((s) => s.hasSelection());

	const handleSelectAll = () => {
		const ids = dataTable
			.filter(r => r.status !== "OPERATIVO")
			.map(r => String(r.patrimonySubCode));

		if (ids.length === 0) return;

		const selectedSet = new Set(selectedAssets);
		const allSelected = ids.every(id => selectedSet.has(id));

		if (allSelected) {
			ids.forEach(id => {
				if (selectedSet.has(id)) toggleSelectAsset(id);
			});
		} else {
			ids.forEach(id => {
				if (!selectedSet.has(id)) toggleSelectAsset(id);
			});
		}
	};

	return {
		parentRef,
		virtualizer,
		modalMethodsDetails: {
			...modalMethodsDetails,
			closeModal: handleCloseMethodDetails,
			openModal: handleOpenMethodDetails,
		},
		modalMethodsTasacion: {
			...modalMethodsTasacion,
			closeModal: handleCloseMethodTasacion,
			openModal: handleOpenMethodTasacion,
		},
		modalMethodsRegularizacion: {
			...modalMethodsRegularizacion,
			closeModal: handleCloseMethodRegularizacion,
			openModal: handleOpenMethodRegularizacion
		},
		dataTable,
		isFetchingDataTable,
		patrimonySelected,
		idPatrimonySelected,
		totalElements,
		totalPages,
		...urlParams,
		setUrlParams,
		companyCode,
		refresh,
		editModalMethods,
  		assetToEdit,
		isoCurrencySelected,
		selectedAssets,
		toggleSelectAsset,
		clearSelectedAssets,
		hasSelection,
		selectRow,
		handleSelectAll,
		resetSelectRow,
		documentoInicial
	};
};