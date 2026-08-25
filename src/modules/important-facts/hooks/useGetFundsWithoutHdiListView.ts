import { useQuery } from "@tanstack/react-query";
import { getFundsWithoutHdiListView } from "../services/important-facts.service";
import { formatFondosSinHDIResponse } from "../adapter/important-facts.adapter";
import { IFondoSinHDIItem } from "../interfaces/important-facts.interface";

export const useGetFundsWithoutHdiListView = (period: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-funds-without-hdi", period],
    queryFn: async () => {
      if (!period) return [] as IFondoSinHDIItem[];
      const response = await getFundsWithoutHdiListView({ period });
      return formatFondosSinHDIResponse(response);
    },
    enabled: !!period,
    initialData: [] as IFondoSinHDIItem[],
  });

  return {
    fundsWithoutHdiList: data,
    isLoadingFundsWithoutHdi: isLoading,
    errorFundsWithoutHdi: error,
  };
};
