import { useQuery } from "@tanstack/react-query";
import { getTypePatrimoniesById } from "../services/active-type.service";
import { formatGetTypePatrimonyByIdAdapter } from "../adapter/format-get-type-patrimonies.adapter";

export const useGetTypePatrimonyById = (id: string) => {
  const { data, isFetching } = useQuery({
    queryKey: ["get-type-patrimony-by-id", { id }],
    queryFn: async () => {
      const response = await getTypePatrimoniesById(id);
      const data = formatGetTypePatrimonyByIdAdapter(response.data);
      return data;
    },
    initialData: null,
    enabled: !!id,
  });

  return {
    data,
    isFetching,
  };
};
