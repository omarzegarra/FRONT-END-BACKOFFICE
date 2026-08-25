import { useQuery } from "@tanstack/react-query";
import { getFundsByOffer } from "../services/important-facts.service";
import { getOffersList } from "../adapter/important-facts.adapter";
import { ICatalogItem } from "../interfaces/important-facts.interface";

export const useGetFundsByOffer = (oferta: string, enabled: boolean = true) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-funds-by-offer", oferta],
    queryFn: async () => {
      if (!oferta) return [] as ICatalogItem[];
      const response = await getFundsByOffer(oferta);
      return getOffersList(response);
    },
    enabled: enabled && !!oferta,
    initialData: [] as ICatalogItem[],
  });

  return {
    fundsByOfferList: data,
    isLoadingFundsByOffer: isLoading,
    errorFundsByOffer: error,
  };
};
