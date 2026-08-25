import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { IGetPlacementTypeResponse } from "../../../interfaces/public-funds.interface";
import { getPlacementType } from "modules/public-funds/services/public-funds.service";


export const useGetPlacementType = () => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { data: placementType, isFetching: isFetchingPlacementType } = useQuery<IGetPlacementTypeResponse>({
    queryKey: ['getPlacementType', { codRegistro }],
    queryFn: async () => {
      const raw = await getPlacementType(codRegistro);
      return raw.data;
    },
    enabled: !!codRegistro,
    initialData: { tipoColocador: null },
  });

  return {
    placementType: placementType.tipoColocador,
    isFetchingPlacementType,
  };
}
