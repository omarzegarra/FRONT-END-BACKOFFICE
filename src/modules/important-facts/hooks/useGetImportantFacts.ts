import { useQuery } from "@tanstack/react-query";
import { getImportantFacts } from "../services/important-facts.service";
import { formatImportantFactsList } from "../adapter/important-facts.adapter";
import { IImportantFactsFilterBody, IImportantFactsRowDisplay } from "../interfaces/important-facts.interface";

export const useGetImportantFacts = (filter: IImportantFactsFilterBody) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["important-facts-list", filter],
    queryFn: async () => {
      const statusesToSearch =
        filter.status === "F" ? ["F", "A"] :
        filter.status === "O" ? ["O"] :
        [filter.status];

      const responses = await Promise.all(
        statusesToSearch.map(async (status) => {
          const requestBody = {
            ...filter,
            ...(status ? { status } : {}),
          };
          if (!status) {
            delete requestBody.status;
          }
          return getImportantFacts(requestBody);
        })
      );

      const responseData = responses.flatMap((response) => {
        const data = response?.data ?? response ?? {};
        return Array.isArray(data) ? data : [];
      });

      const uniqueItems = Array.from(
        new Map(responseData.map((item: any) => [item.id, item])).values()
      );

      return formatImportantFactsList(uniqueItems);
    },
    enabled: !!filter.year && !!filter.month,
    initialData: [] as IImportantFactsRowDisplay[],
  });

  return {
    importantFactsList: data,
    isLoadingImportantFacts: isLoading,
    errorImportantFacts: error,
    refetchImportantFacts: refetch,
  };
};
