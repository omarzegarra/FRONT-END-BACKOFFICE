import { useQuery } from "@tanstack/react-query";
import { formatLetterInstructionAdapter } from "../../adapter/format-letter-instruction.adapter";
import { useParams } from "next/navigation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { formatBodyValuesAdapter } from "modules/values/modules/custody/adapter/format-body-values.adapter";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { useEffect, useState } from "react";
import { getValuesByCodeLetter } from "modules/values/modules/custody/services/value.service";
import { getLetterInstruction } from "modules/values/services/letter.service";

interface FetchedData {
	valuesData: ReturnType<typeof formatBodyValuesAdapter>;
	letterData: ReturnType<typeof formatLetterInstructionAdapter>;
}

export const useEditInstruction = () => {
	const { slug: [companyCode, letterCode, dateRegLetter] } = useParams<{ slug: string[]; }>();
	const { setLoader } = useLoaderStore();
	const urlParams = useQueryParamsCustodyStore((state) => state.urlParams);
	const setUrlParams = useQueryParamsCustodyStore((state) => state.setUrlParams);
	const resetState = useQueryParamsCustodyStore((state) => state.resetState);
	const [totalPages, setTotalPages] = useState(0);
	const [totalElement, setTotalElement] = useState(0);


	const { page, size } = urlParams;

	const fetchData = async (): Promise<FetchedData> => {
		try {
			setLoader(true);

			const [{ data: valuesRes }, { data: letterRes }] = await Promise.all([
				getValuesByCodeLetter({
					codEmpresa: +companyCode,
					codCarta: +letterCode,
				}, page, size),
				getLetterInstruction({
					codEmpresa: +companyCode,
					codCarta: +letterCode
				})
			]);

			setTotalPages(valuesRes.totalPages);
			setTotalElement(valuesRes.totalElements);

			return {
				valuesData: formatBodyValuesAdapter(valuesRes.content),
				letterData: formatLetterInstructionAdapter(letterRes)
			};
		} catch (error) {
			console.error('Error fetching data:', error);
			throw error;
		} finally {
			setLoader(false);
		}
	};

	const { data, ...queryRest } = useQuery({
		queryKey: ['edit-instruction', companyCode, letterCode, dateRegLetter, size, page],
		queryFn: fetchData,
		select: (data) => ({
			valuesData: data.valuesData,
			letterData: data.letterData
		}),
		retry: 1
	});

	useEffect(() => {
		return () => {
			resetState();
		};
	}, [resetState]);

	return {
		valuesData: data?.valuesData,
		letterData: data?.letterData,
		totalValuePage: totalPages,
		totalValueElement: totalElement,
		setUrlParams,
		size,
		page,
		...queryRest

	};
};