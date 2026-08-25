'use client';

import { CampaignManagementTable } from './CampaignManagementTable/CampaignManagementTable';
import { FilterBoxCampaignManagement } from './FilterBoxCampaignManagement/FilterBoxCampaignManagement';

export const CampaignManagementContainer = () => {
	return (
		<div className='space-y-4'>
			<FilterBoxCampaignManagement />
			<CampaignManagementTable />
		</div>
	);
};
