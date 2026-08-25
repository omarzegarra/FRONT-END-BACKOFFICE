import { useQuery } from "@tanstack/react-query"
import { formatCatalogListStatus } from "modules/public-funds/adapter/public-fund-adapter";
import { getPaymentOriginsDetails } from "modules/public-funds/services/public-funds.service";

export const useGetPaymentOriginDetails = () => {
  const { data: paymentOriginDetails, isFetching: isFetchingPaymentOriginsDetails } = useQuery({
    queryKey: ["getPaymentOriginDetails"],
    queryFn: async () => {
      const raw = await getPaymentOriginsDetails();
      return formatCatalogListStatus(raw.data);
    },
  })
  return {
    paymentOriginDetails,
    isFetchingPaymentOriginsDetails
  }
}
