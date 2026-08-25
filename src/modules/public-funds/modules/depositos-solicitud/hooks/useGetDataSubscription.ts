import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getDataSubscription } from "../services/depositos.service";
import { IGetDataSubscriptionResponse } from "../interfaces/depositos-solicitud.interface";


export const useGetDataSubscription = () => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { data: dataSubscription, isFetching: isFetchingDataSubscription } = useQuery<IGetDataSubscriptionResponse>({
    queryKey: ['getDataSubscription', { codRegistro }],
    queryFn: async () => {
      const raw = await getDataSubscription(codRegistro);
      return raw.data;
    },
    enabled: !!codRegistro,
    initialData: { importeSolicitud: ['0', '0'], sumaDepositos: '0' },
  });

  return {
    dataSubscription,
    isFetchingDataSubscription,
  };
}
