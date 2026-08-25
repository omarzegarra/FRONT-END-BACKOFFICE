import { useQuery } from "@tanstack/react-query";
import { shareCard } from "../services/services-customer-card.service";
import { useClientRegisterStore } from "../store/useClientRegisterStore";
import { useCompanyStore } from "../registration-card/company-type/store/useCompanyStore";
import { formatShareCardAdapter } from "../adapter/format-share-card.interface";
import { useExtraCardStore } from "../registration-card/natural-person/modules/extra-card-data/store/useExtraCardStore";
import { useStatementSourceFundsStore } from "../registration-card/natural-person/modules/statement-source-funds/store/useStatementSourceFundsStore";

export const useGetExtraCardsLinks = () => {
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const company = useCompanyStore((state) => state.company);
  const companiesExtra = useExtraCardStore((state) => state.initialValues);
  const sourceFunds = useStatementSourceFundsStore(
    (state) => state.initialValues
  );

  const { data: dataExtraCompanies, isFetching: isFetchindExtraCompanies } =
    useQuery({
      queryKey: ["endRegister", { companiesExtra, company }],
      queryFn: async () => {
        const response = await shareCard({
          companies: [company, ...companiesExtra.companies],
          customerCode,
        });
        const data = formatShareCardAdapter(response.data);
        return data;
      },
      initialData: {
        cards: [],
      },
     enabled: sourceFunds.typeSignature === "M" || sourceFunds.typeSignature === "V"

    });

  return { dataExtraCompanies, isFetchindExtraCompanies };
};
