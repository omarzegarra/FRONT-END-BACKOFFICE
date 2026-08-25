import { useQuery } from "@tanstack/react-query"
import { getTypeMovements } from "../services/transaction.service"
import { formatTypeMovementAdapter } from "../adapter/format-type-movement.adapter";


export const useGetTypeMovement = () => {

  const { data:dataMovements, isFetching:isFetchingMovements } = useQuery({
    queryKey: ["type-movement"],
    queryFn: async() => {
      const response = await getTypeMovements();
      const data = formatTypeMovementAdapter(response.data);
      return data;
    },
    initialData: [],
  })
  
  return {
    dataMovements,
    isFetchingMovements,
  }
}
