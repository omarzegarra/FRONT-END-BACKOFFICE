
import { DocType } from '@global/constants/enums';
import { useDocumentReniec } from '@global/hooks/useDocumentReniec';
import { IDocumentReniec } from '@global/interface/document-reniec.interface';
import { useCallback, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useDataSunatByRuc } from './useDataSunatByRuc';
import { IGetDataSunatByRucResponseFormat } from 'modules/customer-registration/interface/data-sunat-by-ruc.interface';

export type FieldMappingReniec = {
	[key: string]: keyof IDocumentReniec;
};

export type FieldMappingSunat = {
	[key: string]: keyof IGetDataSunatByRucResponseFormat;
};

export interface GetDataByDocumentProps {
	docNumber: string,
	prefix?: string,
	index?: number;
	docType: string;
	refProvince?: React.MutableRefObject<string>;
	refDepartment?: React.MutableRefObject<string>;
	refCountry?: React.MutableRefObject<string>;
}

export interface GetReniecDataProps extends GetDataByDocumentProps {
	fieldMapping: FieldMappingReniec;
}

export interface GetSunatDataProps extends GetDataByDocumentProps {
	fieldMapping: FieldMappingSunat;
}

export interface GetDocumentDataProps extends GetDataByDocumentProps {
	fieldMapping: FieldMappingReniec | FieldMappingSunat;
}

export type LoadingDocuments = Record<number, boolean>;

export const useGetDataByDocument = () => {
	const [loadingReniec, setLoadingReniec] = useState<LoadingDocuments>({});
	const [loadingSunat, setLoadingSunat] = useState<LoadingDocuments>({});
	const [loadingDocument, setLoadingDocument] = useState<LoadingDocuments>({});
	const { onDocumentReniec } = useDocumentReniec();
	const { onDataSunatByRuc } = useDataSunatByRuc();
	const { setValue } = useFormContext();

	const getReniecData = useCallback(
		async ({ docNumber, fieldMapping, prefix, index, docType, refCountry, refDepartment, refProvince }: GetReniecDataProps) => {
			if (docType !== DocType.DNI || docNumber?.length !== 8) return;

			const key = (index ?? -1);
			setLoadingReniec((prev) => ({ ...prev, [key]: true }));

			const reniecData = await onDocumentReniec(docNumber);

			Object.entries(fieldMapping).forEach(([formField, reniecField]) => {
				if (refCountry && refProvince && refDepartment) {
					refDepartment.current = reniecData.department;
					refProvince.current = reniecData.province;
					refCountry.current = reniecData.country;
				}

				if (prefix) {
					setValue(`${prefix}.${formField}`, reniecData[reniecField], {
						shouldValidate: true,
					});
					return;
				}

				setValue(formField, reniecData[reniecField], {
					shouldValidate: true,
				});
			});



			setLoadingReniec((prev) => ({ ...prev, [key]: false }));
		},
		[onDocumentReniec, setValue]
	);

	const getSunatData = useCallback(
		async ({ docNumber, docType, fieldMapping, index, prefix, refCountry, refDepartment, refProvince }: GetSunatDataProps) => {
			if (docType !== DocType.RUC || docNumber?.length !== 11) return;

			const key = (index ?? -1);
			setLoadingSunat((prev) => ({ ...prev, [key]: true }));

			const sunatData = await onDataSunatByRuc(docNumber);


			Object.entries(fieldMapping).forEach(([formField, reniecField]) => {
				if (refCountry && refProvince && refDepartment) {
					refDepartment.current = sunatData.department;
					refProvince.current = sunatData.province;
					refCountry.current = sunatData.country;
				}

				if (prefix) {
					setValue(`${prefix}.${formField}`, sunatData[reniecField], {
						shouldValidate: true,
					});
					return;
				}

				setValue(formField, sunatData[reniecField], {
					shouldValidate: true,
				});
			});

			setLoadingSunat((prev) => ({ ...prev, [key]: false }));
		}, [onDataSunatByRuc, setValue]);


	const getDocumentData = useCallback(
		async (params: GetDocumentDataProps) => {
			const { docType, docNumber, index } = params;
			const key = index ?? -1;

			try {
				if (docType === DocType.DNI && docNumber?.length === 8) {
					setLoadingDocument(prev => ({ ...prev, [key]: true }));
					await getReniecData({
						...params,
						fieldMapping: params.fieldMapping as FieldMappingReniec
					});
				} else if (docType === DocType.RUC && docNumber?.length === 11) {
					setLoadingDocument(prev => ({ ...prev, [key]: true }));
					await getSunatData({
						...params,
						fieldMapping: params.fieldMapping as FieldMappingSunat
					});
				}
			} finally {
				setLoadingDocument(prev => ({ ...prev, [key]: false }));
			}
		},
		[getReniecData, getSunatData]
	);

	return {
		getReniecData,
		getSunatData,
		loadingReniec,
		loadingSunat,
		getDocumentData,
		loadingDocument
	};
};