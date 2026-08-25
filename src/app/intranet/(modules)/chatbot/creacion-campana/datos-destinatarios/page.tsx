import { DataRecipientsMainContainer } from 'modules/chatbot/modules/data-recipients/components/DataRecipientsContainer';
import { Suspense } from 'react';

const DataRecipientsPage = () => {
	return (
		<Suspense>
			<DataRecipientsMainContainer />
		</Suspense>
	);
};

export default DataRecipientsPage;
