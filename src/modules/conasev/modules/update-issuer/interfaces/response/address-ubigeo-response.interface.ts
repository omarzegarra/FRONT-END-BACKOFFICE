export interface Sort {
	direction: "ASC" | "DESC";
	property: string;
	ignoreCase: boolean;
	nullHandling: "NATIVE" | "NULLS_FIRST" | "NULLS_LAST";
	ascending: boolean;
	descending: boolean;
}

export interface Pageable {
	pageNumber: number;
	pageSize: number;
	sort: Sort[];
	offset: number;
	paged: boolean;
	unpaged: boolean;
}

export interface ContentItem {
	codEmisor: string;
	tipo: string;
	nroDoc: string;
	direccion: string;
	codPostal: string;
	ubigeo: string;
}

export interface AddressUbigeoDataFormat {
	issuerCode: string;
	type: string;
	docNumber: string;
	address: string;
	postalCode: string;
	ubigeo: string;
}

export interface AddressUbigeoDataResponse {
	status: "SUCCESS" | "ERROR" | string;
	message: string;
	data: {
		content: ContentItem[];
		pageable: Pageable;
		last: boolean;
		totalPages: number;
		totalElements: number;
		size: number;
		number: number;
		sort: Sort[];
		first: boolean;
		numberOfElements: number;
		empty: boolean;
	};
}
