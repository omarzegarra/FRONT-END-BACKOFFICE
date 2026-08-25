import { MassiveEvaluationContainer } from 'modules/risk/modules/massive-evaluation/ui/MassiveEvaluationContainer';
import { Suspense } from 'react';

const MassiveEvaluationPage = () => {
	return (
		<Suspense>
			<MassiveEvaluationContainer />
		</Suspense>
	);
};

export default MassiveEvaluationPage;
