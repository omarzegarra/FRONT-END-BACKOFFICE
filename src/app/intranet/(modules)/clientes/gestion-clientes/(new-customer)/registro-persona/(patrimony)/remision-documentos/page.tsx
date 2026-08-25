import { SubmissionDocumentsContainer } from 'modules/customer-registration/registration-card/patrimony/modules/submission-documents/SubmissionDocumentsContainer';
import { Suspense } from 'react';

const SubmissionDocumentsPage = () => {
	return (
		<Suspense>
			<SubmissionDocumentsContainer />
		</Suspense>
	);
};

export default SubmissionDocumentsPage;
