import { QuotationContainer } from 'modules/currencies/quotation/ui/QuotationContainer';
import { Suspense } from 'react';

const QuotationPage = () => {
	return (
		<Suspense>
			<QuotationContainer />
		</Suspense>
	);
};

export default QuotationPage;
