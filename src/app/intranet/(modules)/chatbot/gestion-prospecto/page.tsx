import { GestionClientesPage } from 'modules/chatbot/modules/campaign-management/components/GestionClientesPage/GestionClientesPage';
import { Suspense } from 'react';

const GestionProspecto = () => {
	return (
		<Suspense>
			<GestionClientesPage />
		</Suspense>
	);
};

export default GestionProspecto;
