import { ProductTypeBox } from 'modules/customer-registration/registration-card/product-type/ProductTypeBox';
import { Suspense } from 'react';

const ProductTypePage = () => {
	return (
		<Suspense>
			<ProductTypeBox />
		</Suspense>
	);
};

export default ProductTypePage;