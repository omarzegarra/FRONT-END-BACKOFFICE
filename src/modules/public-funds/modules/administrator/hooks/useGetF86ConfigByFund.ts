import { useQuery } from "@tanstack/react-query"
import { getF86ConfigByFund } from "../service/setupfund.service";
import { toast } from "react-toastify";

export const useGetF86ConfigByFund = (fundCode: string) => {

    const { data: f86ConfigFund, isFetching: isFetchingF86ConfigFund, refetch: refetchGetF86Config } = useQuery({
        queryKey: ['getF86ConfigByFund', fundCode],
        queryFn: async () => {
            const raw = await getF86ConfigByFund(fundCode);

            //if (raw.data === null) toast.error("No existe fondo configurado con ese código.")

            return raw.data
        },
        enabled: false
    });

    return {
        f86ConfigFund,
        isFetchingF86ConfigFund,
        refetchGetF86Config
    }
}