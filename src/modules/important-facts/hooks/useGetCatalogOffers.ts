import { useQuery } from "@tanstack/react-query";
import { getOffers } from "../services/important-facts.service";
import { getOffersList } from "../adapter/important-facts.adapter";
import { ICatalogItem } from "../interfaces/important-facts.interface";

export const useGetCatalogOffers = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-catalog-offers"],
    queryFn: async () => {
      const response = await getOffers();
      return getOffersList(response);
    },
    initialData: [] as ICatalogItem[],
  });

  return {
    offersList: data,
    isLoadingOffers: isLoading,
    errorOffers: error,
  };
};
