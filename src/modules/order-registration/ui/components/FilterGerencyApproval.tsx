import { useEffect } from 'react';
import { useFilterApproval } from '../../hooks/useFilterApproval';
import { FilterBaseApproval } from './FilterBaseApproval';
import { BoardApprovalFormValues } from 'modules/order-registration/modules/table-approval/schema/board-approval.schema';
import {
	INITIAL_VALUES_BODY_REQUEST_GERENCY,
	useGerencyApprovalParams,
} from 'modules/order-registration/modules/table-approval/store/useGerencyApprovalParams';
import { INITIAL_VALUES_URL_PARAMS } from 'modules/order-registration/modules/table-approval/store/useTableApprovalParams';

interface IFilterApprovalProps {
	items: any[];
	openModalMultipleManagement: (type: 'approve' | 'reject') => void;
	clearSelectsItems: () => void;
}

export const FilterGerencyApproval = ({
	items,
	openModalMultipleManagement,
	clearSelectsItems,
}: IFilterApprovalProps) => {
	const setBodyRequest = useGerencyApprovalParams(
		(state) => state.setBodyRequest,
	);
	const setParams = useGerencyApprovalParams((state) => state.setUrlParams);

	const {
		control,
		isValid,
		handleSubmit,
		orderStatusList,
		isFetchingOrderStatus,
		reset
	} = useFilterApproval();

	const onSubmit = (data: BoardApprovalFormValues) => {
		setBodyRequest({
			...INITIAL_VALUES_BODY_REQUEST_GERENCY,
			idEstado: data.status,
		});

		setParams(INITIAL_VALUES_URL_PARAMS);

		clearSelectsItems();
	};

	useEffect(() => {
		return () => {
			useGerencyApprovalParams.getState().resetState();
			clearSelectsItems();
		};
	}, []);

	const handleReset = () => {
		setBodyRequest(INITIAL_VALUES_BODY_REQUEST_GERENCY);
		clearSelectsItems();
		reset();
	}

	return (
		<FilterBaseApproval
			control={control}
			isValid={isValid}
			handleSubmit={handleSubmit(onSubmit)}
			orderStatusList={orderStatusList}
			isFetchingOrderStatus={isFetchingOrderStatus}
			items={items}
			openModalMultipleManagement={openModalMultipleManagement}
			reset={handleReset}
		/>
	);
};
