import { useQuery } from "@tanstack/react-query";
import { getDepositFormOptions } from "../../../services/depositos.service";
import { formatCatalogListStatus } from "modules/mutual-funds/adapter/mutual-funds.adapter";

interface Props {
  bankOption?: string;
}

export const useGetDepositFormOptions = ({ bankOption }: Props) => {

  const { data: depositFormOptions, isFetching: isFetchingDepositFormOptions } = useQuery({
    queryKey: ['getDepositFormOptions', { bankOption }],
    queryFn: async () => {
      const raw = await getDepositFormOptions(bankOption);
      return formatCatalogListStatus(raw.data);
    },
    enabled: !!bankOption,
    initialData: [],
  });

  return {
    depositFormOptions,
    isFetchingDepositFormOptions,
  };
}
