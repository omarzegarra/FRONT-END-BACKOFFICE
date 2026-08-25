import { CustomerManageContainer } from 'modules/chatbot/modules/customer-manage/components/CustomerManageContainer';
import { Suspense } from 'react';

const GestionConversaciones = () => {
	return (
		<Suspense>
			<CustomerManageContainer />
		</Suspense>
	);
};

export default GestionConversaciones;
