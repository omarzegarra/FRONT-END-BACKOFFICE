import { useMemo } from "react";
import { useEffect, useState, useCallback } from "react";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useQuestionsModalStore, useConsultQuestions } from "../../store/useQuestionsModalStore";
import { useModal } from "@global/hooks/useModal";
import { useQuery } from "@tanstack/react-query";
import { getListQuestions } from "../../services/services-question.service";
import { formatQuestions } from "../../adapter/question.adapter";

export const useQuestionsAnswersTable = () => {
  const bodyRequest = useConsultQuestions((state) => state.bodyRequest);
  const urlParams = useConsultQuestions((state) => state.urlParams);
  const setUrlParams = useConsultQuestions((state) => state.setUrlParams);
  const resetBodyRequest = useConsultQuestions((state) => state.reset);

  const { page, size } = urlParams;
  const onOpenModal = useQuestionsModalStore((state) => state.openModal);
  const onCloseModal = useQuestionsModalStore((state) => state.closeModal);
  const isOpenModal = useQuestionsModalStore((state) => state.isOpen);

  const modalDetailsMethods = useModal();

  // Estados locales para romper loop infinito
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const handleSetUrlParams = useCallback(
    (newParams: Partial<typeof urlParams>) => setUrlParams(newParams),
    [setUrlParams]
  );

const stableBodyRequest = useMemo(() => bodyRequest, [JSON.stringify(bodyRequest)]);


  const { data = [], isFetching } = useQuery({
    queryKey: ["list-questions", page, size, JSON.stringify(stableBodyRequest)],
    queryFn: async () => {
      console.log("Render hook queryFn:", { page, size, stableBodyRequest });
      const raw = await getListQuestions(page.toString(), size.toString(), stableBodyRequest);
      const formatted = formatQuestions(raw.data);
      setTotalElements(raw.data.totalElements);
      setTotalPages(raw.data.totalPages);
      return formatted.results;
    },
    staleTime: 5000,
  });

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: data,
    estimateSize: 50,
    overscan: 5,
  });

  useEffect(() => {
    return () => {
      resetBodyRequest();
    };
  }, [resetBodyRequest]);

  const isEditable = useQuestionsModalStore((state) => state.isEditable);


  return {
    parentRef,
    virtualizer,
    dataTable: data,
    totalElements,
    totalPages,
    isFetchingQuestions: isFetching,
    isOpenModal,
    onOpenModal,
    onCloseModal,
    modalDetailsMethods,
    setUrlParams: handleSetUrlParams,
    bodyRequest,
    ...urlParams,
    isEditable,
  };
};
