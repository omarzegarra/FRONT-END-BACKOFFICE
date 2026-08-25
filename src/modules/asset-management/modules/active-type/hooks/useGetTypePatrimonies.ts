import { useQuery } from "@tanstack/react-query"
import { getTypePatrimonies } from "../services/active-type.service"
import { formatGetTypePatrimoniesAdapter } from "../adapter/format-get-type-patrimonies.adapter";

export const useGetTypePatrimonies = () => {
  
  const { data, isFetching } = useQuery({
    queryKey: ['typePatrimonies'],
    queryFn: async() => {
      const response = await getTypePatrimonies();
      const data = formatGetTypePatrimoniesAdapter(response.data);
      return data;
    },
    initialData: [],
  })
  
  return {
    dataTypePatrimonies: data,
    isFetchingTypePatrimonies: isFetching,
  }
}
