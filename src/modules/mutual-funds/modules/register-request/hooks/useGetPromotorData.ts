import { useQuery } from "@tanstack/react-query"
import { getPromotorData } from "../services/register-request.service";
import { formatCatalogElementResponse } from "modules/mutual-funds/adapter/mutual-funds.adapter";

export const useGetPromotorData = ({ promotorCode }: { promotorCode: string }) => {
  const { data: promotorData, isFetching: isFetchingPromotor } = useQuery({
    queryKey: ["getPromotorData", promotorCode],
    queryFn: async () => {
      const raw = await getPromotorData(promotorCode);
      return formatCatalogElementResponse(raw.data);
    },
    enabled: !!promotorCode,
  })
  return {
    promotorData,
    isFetchingPromotor
  }
}
