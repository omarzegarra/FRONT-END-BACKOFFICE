import { useQuery } from "@tanstack/react-query";
import { getValidateOperationNumber } from "../../../services/depositos.service";
import { useDebounce, useDebouncedCallback } from "use-debounce";
import { useEffect, useState } from "react";

interface Props {
  operationNumber: string;
}

export const useValidateOperationNumber = ({ operationNumber }: Props) => {
  const [debouncedOperationNumber] = useDebounce(operationNumber, 1500);
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    if (operationNumber) {
      setIsDebouncing(true);
    }
  }, [operationNumber]);

  useEffect(() => {
    if (debouncedOperationNumber) {
      setIsDebouncing(false);
    }
  }, [debouncedOperationNumber]);

  const { data: validationOpeResponse, isFetching: isFetchingValidationOpe } = useQuery({
    queryKey: ['validateOperationNumber', { debouncedOperationNumber }],
    queryFn: async () => {
      const raw = await getValidateOperationNumber(debouncedOperationNumber);
      return raw.data;
    },
    enabled: !!debouncedOperationNumber,
    initialData: null,
  });

  const isLoadingValidation = isDebouncing || isFetchingValidationOpe;

  return {
    validationOpeResponse,
    isLoadingValidation,
  };
}
