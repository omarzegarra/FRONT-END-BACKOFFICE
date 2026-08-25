import { useQuery } from "@tanstack/react-query";
import { getListCertificates } from "../../../services/subscription.service";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";

export const useModalShowCertificate = () => {
    const { investmentRequest } = useFMSubscriptionContext();
    const { data: certificates, isFetching: isFetchingCertificates } = useQuery({
        queryKey: ['get-certificates-part', investmentRequest.codRegistro],
        queryFn: async () => {
            const { data } = await getListCertificates(investmentRequest.codRegistro);
            return data.data;
        },
        initialData: [],
    });

    return {
        certificates,
        isFetchingCertificates
    };
}
