import { ManagementQuestionsAnswersContainer } from 'modules/chatbot/modules/management-questions-answers/components/ManagementQuestionsAnswersContainer';
import { Suspense } from 'react';

const ManagementQuestionsAnswersPage = () => {
	return (
		<Suspense>
			<ManagementQuestionsAnswersContainer />
		</Suspense>
	);
};

export default ManagementQuestionsAnswersPage;
