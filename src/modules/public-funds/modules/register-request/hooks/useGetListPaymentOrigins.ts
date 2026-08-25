import { useQuery } from "@tanstack/react-query"
import { formatCatalogListStatus } from "modules/public-funds/adapter/public-fund-adapter";
import { getPaymentOrigins } from "modules/public-funds/services/public-funds.service";

export const useGetListPaymentOrigins = () => {
  const { data: paymentOrigins, isFetching: isFetchingPaymentOrigins } = useQuery({
    queryKey: ["getPaymentOrigins"],
    queryFn: async () => {
      const raw = await getPaymentOrigins();
      return formatCatalogListStatus(raw.data);
    },
  })
  return {
    paymentOrigins,
    isFetchingPaymentOrigins
  }
}
