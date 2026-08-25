import { SignatureManagementContainer } from 'modules/customer-registration/modules/signature-management/SignatureManagementContainer';
import { Suspense } from 'react';

const SignatureManagementPage = () => {
	return (
		<Suspense>
			<SignatureManagementContainer />
		</Suspense>
	);
};

export default SignatureManagementPage;
