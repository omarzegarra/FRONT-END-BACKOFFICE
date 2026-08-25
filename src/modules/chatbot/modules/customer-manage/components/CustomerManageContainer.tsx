'use client';

import { CustomerManageTable } from './CustomerManageTable/CustomerManageTable';
import { FilterBoxCustomerManage } from './FilterBoxCustomerManage/FilterBoxCustomerManage';

export const CustomerManageContainer = () => {
	return (
		<div className='space-y-4'>
			<FilterBoxCustomerManage />
			<CustomerManageTable />
		</div>
	);
};
