import { useQuery } from "@tanstack/react-query";
import { getAllFundsListView } from "../services/important-facts.service";
import { formatFondosList } from "../adapter/important-facts.adapter";
import { IFondoItem } from "../interfaces/important-facts.interface";
import { getResponseList } from "./important-facts.helpers";

export const useGetFundsListView = (idRegistro: number | string, tipo: string, enabled: boolean = true) => {
  const safeIdRegistro = Number(idRegistro);
  const isValidId = !Number.isNaN(safeIdRegistro);

  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-funds-list-view", idRegistro, tipo],
    queryFn: async () => {
      if (!isValidId) return [] as IFondoItem[];
      const response = await getAllFundsListView(safeIdRegistro, tipo);
      const list = getResponseList<any>(response);
      return formatFondosList(Array.isArray(list) ? list : []);
    },
    enabled: enabled && isValidId,
    initialData: [] as IFondoItem[],
  });

  return {
    fundsListView: data,
    isLoadingFundsListView: isLoading,
    errorFundsListView: error,
  };
};
