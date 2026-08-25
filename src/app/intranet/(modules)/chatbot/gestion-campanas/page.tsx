import { CampaignManagementContainer } from 'modules/chatbot/modules/campaign-management/components/CampaignManagementContainer';
import { Suspense } from 'react';

const CampaignManagement = () => {
	return (
		<Suspense>
			<CampaignManagementContainer />
		</Suspense>
	);
};

export default CampaignManagement;
