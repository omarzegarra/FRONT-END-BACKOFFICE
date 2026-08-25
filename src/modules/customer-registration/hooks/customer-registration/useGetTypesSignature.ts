import { useQuery } from "@tanstack/react-query";
import {
	selectCatalogAdapter,
	selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTypesSignature } from "modules/customer-registration/services/customer-registration.service";


export const useGetTypesSignature = () => {
	const { data: dataTypesSignature = [], isFetching: isFetchingTypesSignature } =
		useQuery({
			queryKey: ["yypes-signature-catalog"],
			queryFn: async () => {
				const response = await getTypesSignature();
				const data = selectCatalogFormatData(response.data);
				return selectCatalogAdapter(data);
			},
		});

	return {
		dataTypesSignature,
		isFetchingTypesSignature,
	};
};


