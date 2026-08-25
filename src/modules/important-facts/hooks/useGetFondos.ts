import { useQuery } from "@tanstack/react-query";
import { getFondos } from "../services/important-facts.service";
import { formatFondosListWithPrivado } from "../adapter/important-facts.adapter";
import { IFondoItem } from "../interfaces/important-facts.interface";

export const useGetFondos = (page: number = 1, size: number = 10) => {
  const { data, isLoading, error } = useQuery<IFondoItem[]>({
    queryKey: ["important-facts-fondos", page, size],
    queryFn: async () => {
      const response = await getFondos(page, size);
      return formatFondosListWithPrivado(response?.data ?? []);
    },
    initialData: [],
  });

  return {
    fondosList: data ?? [],
    totalElements: data?.length ?? 0,
    totalPages: data && data.length > 0 ? 1 : 0,
    currentPage: page,
    pageSize: size,
    isLoadingFondos: isLoading,
    errorFondos: error,
  };
};
