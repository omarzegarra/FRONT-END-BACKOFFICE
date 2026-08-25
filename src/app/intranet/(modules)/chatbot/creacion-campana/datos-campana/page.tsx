import { DataCampaignContainer } from 'modules/chatbot/modules/data-campaign/components/DataCampaignContainer';
import { Suspense } from 'react';

const DataCampaignPage = () => {
	return (
		<Suspense>
			<DataCampaignContainer />
		</Suspense>
	);
};

export default DataCampaignPage;
