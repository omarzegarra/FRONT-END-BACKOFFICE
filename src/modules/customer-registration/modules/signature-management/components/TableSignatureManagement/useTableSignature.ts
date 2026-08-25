import { useRowSelect } from "@global/providers/RowSelectProvider";

import { useEffect, useState } from "react";
import { useGetSignatures } from "../../hooks/useGetSignatures";
import { useSignatureDataParams } from "../../store/useSignatureDataParams";
import { useGetSignaturesCorp } from "../../hooks/useGetSignaturesCorp";
import { ISignatoryCorpFormat } from "../../interfaces/signature-corp-response.interface";

export const useTableSignature = () => {
  const [openModal, setOpenModal] = useState(false);
  const [dataModal, setDataModal] = useState<ISignatoryCorpFormat | null>(null);

  const handleOpenModal = (data: ISignatoryCorpFormat) => {
    setDataModal(data);
    setOpenModal((prev) => !prev);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setDataModal(null);
  };

  const company = useSignatureDataParams((state) => state.bodyRequest.company);
  const urlParams = useSignatureDataParams((state) => state.urlParams);
  const setUrlParams = useSignatureDataParams((state) => state.setUrlParams);
  const resetBody = useSignatureDataParams((state) => state.resetState);

  const {
    data: dataTable = [],
    totalElements,
    totalPages,
    isFetching: isFetchingDataTable,
  } = useGetSignaturesCorp(company, urlParams);

  const { resetSelectRow } = useRowSelect();

  useEffect(() => {
    return () => {
      resetBody();
    };
  }, []);

  return {
    totalElements,
    totalPages,
    dataTable,
    isFetchingDataTable,
    setUrlParams,
    resetSelectRow,
    handleOpenModal,
    handleCloseModal,
    openModal,
    dataModal,
    ...urlParams,
  };
};
