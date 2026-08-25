import { useQuery } from "@tanstack/react-query";
import { getFondosView } from "../services/important-facts.service";
import { formatFondosFromCatalog } from "../adapter/important-facts.adapter";
import { IFondoItem } from "../interfaces/important-facts.interface";

export const useGetFondosView = (idRecord: number = 10, type: string = "P") => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-fondos-view", idRecord, type],
    queryFn: async () => {
      const response = await getFondosView({ idRecord, type });
      return formatFondosFromCatalog(response?.data ?? {});
    },
    initialData: [] as IFondoItem[],
  });

  return {
    fondosViewList: data,
    isLoadingFondosView: isLoading,
    errorFondosView: error,
  };
};
