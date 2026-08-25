import { UploadTIRContainer } from 'modules/accounting/modules/upload-tir/components/UploadTIRContainer';
import React, { Suspense } from 'react';

const UploadTIRPage = () => {
	return (
		<Suspense>
			<UploadTIRContainer />
		</Suspense>
	);
};

export default UploadTIRPage;
