import { useQuery } from "@tanstack/react-query";
import { getListCertificates } from "../../../services/subscription.service";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";

export const useModalShowCertificate = () => {
    const { investmentRequest } = useSubscriptionContext();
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
