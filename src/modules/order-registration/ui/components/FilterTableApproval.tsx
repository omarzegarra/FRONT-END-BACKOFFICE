import { useFilterApproval } from '../../hooks/useFilterApproval';
import { FilterBaseApproval } from './FilterBaseApproval';
import {
	INITIAL_VALUES_BODY_REQUEST_APPROVAL,
	INITIAL_VALUES_URL_PARAMS,
	useTableApprovalParams,
} from 'modules/order-registration/modules/table-approval/store/useTableApprovalParams';
import { BoardApprovalFormValues } from 'modules/order-registration/modules/table-approval/schema/board-approval.schema';
import { useEffect } from 'react';

interface IFilterApprovalProps {
	items: any[];
	openModalMultipleManagement: (type: 'approve' | 'reject') => void;
	clearSelectsItems: () => void;
}

export const FilterTableApproval = ({
	items,
	openModalMultipleManagement,
	clearSelectsItems,
}: IFilterApprovalProps) => {
	const setBodyRequest = useTableApprovalParams(
		(state) => state.setBodyRequest,
	);
	const setParams = useTableApprovalParams((state) => state.setUrlParams);

	const {
		control,
		isValid,
		handleSubmit,
		orderStatusList,
		isFetchingOrderStatus,
		reset,
	} = useFilterApproval();

	const onSubmit = (data: BoardApprovalFormValues) => {
		setBodyRequest({
			...INITIAL_VALUES_BODY_REQUEST_APPROVAL,
			idEstado: data.status,
		});
		setParams(INITIAL_VALUES_URL_PARAMS);
		clearSelectsItems();
	};

	useEffect(() => {
		return () => {
			useTableApprovalParams.getState().resetState();
			clearSelectsItems();
		};
	}, []);

	const handleReset = () => {
		setBodyRequest(INITIAL_VALUES_BODY_REQUEST_APPROVAL);
		clearSelectsItems();
		reset();
	};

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
