import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAccountBankOptions } from "../services/depositos.service";
import { formatListBankAdapter } from "modules/mutual-funds/adapter/mutual-funds.adapter";


export const useGetAccountBankOptions = () => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { data: accountBankOptions, isFetching: isFetchinAccountBankOptions } = useQuery({
    queryKey: ['getAccountBankOptions', { codRegistro }],
    queryFn: async () => {
      const raw = await getAccountBankOptions(codRegistro);
      return formatListBankAdapter(raw.data);
    },
    enabled: !!codRegistro,
    initialData: [],
  });

  return {
    accountBankOptions,
    isFetchinAccountBankOptions,
  };
}
