import { useEffect } from "react";
import { useGetCustodyQuery } from "modules/values/hooks/useGetCustodyQuery";
import { useQueryParamsCustodyStore } from "../store/useQueryParamsCustodyStore";
import { useQueryParamsLetterStore } from "../modules/register-letters/store/useQueryParamsLetter";
import { useRowSelection } from "@global/providers/RowSelectionProvider";

export const useOperationCustody = () => {
  const { resetSelectRow } = useRowSelection();
  const urlParams = useQueryParamsCustodyStore((state) => state.urlParams);
  const bodyRequest = useQueryParamsCustodyStore((state) => state.bodyRequest);
  const setUrlParams = useQueryParamsCustodyStore(
    (state) => state.setUrlParams
  );
  const resetCodes = useQueryParamsLetterStore((state) => state.resetCodes);

  const resetState = useQueryParamsCustodyStore((state) => state.resetState);

  const { page, size } = urlParams;

  const { dataTableCustody, isFetchingCustody, totalElement, totalPages } = useGetCustodyQuery({
    bodyRequest,
    page,
    size,
  });

  useEffect(() => {
    return () => {
      resetState();
      resetCodes();
    };
  }, []);


  return {
    dataTableCustody,
    isFetchingCustody,
    totalElement,
    totalPages,
    size,
    page,
    setUrlParams,
    resetSelectRow
  };
};
