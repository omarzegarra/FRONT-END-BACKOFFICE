import { ShipmentSchedulingContainer } from 'modules/chatbot/modules/shipment-scheduling/components/ShipmentSchedulingContainer';
import { Suspense } from 'react';

const ShipmentSchedulingPage = () => {
	return (
		<Suspense>
			<ShipmentSchedulingContainer />
		</Suspense>
	);
};

export default ShipmentSchedulingPage;
