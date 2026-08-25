import { PreEvaluation } from 'modules/factoring/modules/pre-evaluation/ui/PreEvaluation';
import { Suspense } from 'react';

const NewPrevaluationPage = () => {
	return (
		<Suspense>
			<PreEvaluation />
		</Suspense>
	);
};

export default NewPrevaluationPage;
