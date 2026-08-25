import { useQuery } from "@tanstack/react-query";
import { validateOperationNumVoucher } from "../services/client-fundexp.service";
import { useDebounce } from "use-debounce";
import { useEffect, useState } from "react";

export const useValidateOperationNumVoucher = (opeNumber: string, enabled = true) => {
const [debouncedOperationNumber] = useDebounce(opeNumber, 1000);
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    if (opeNumber) {
      setIsDebouncing(true);
    }
  }, [opeNumber]);

  useEffect(() => {
    if (debouncedOperationNumber) {
      setIsDebouncing(false);
    }
  }, [debouncedOperationNumber]);

    const { data: isValidOperationNumVoucher, isFetching: isFetchingValidateOperationNumVoucher } = useQuery({
        queryKey: ['validateOperationNumVoucher', debouncedOperationNumber],
        queryFn: async () => {
            const raw = await validateOperationNumVoucher(debouncedOperationNumber);
            return raw.data.isRegistered;
        },
        enabled: enabled && !!debouncedOperationNumber,
        initialData: false
    });

    const isLoading = isValidOperationNumVoucher ||  isDebouncing;

    return {
        isValidOperationNumVoucher,
        isFetchingValidateOperationNumVoucher: isLoading
    };
}
