import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { CompanyType } from "@global/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { getListOperationTypes } from "modules/customer-registration/services/jurical-person.service";

export const useGetListOperationTypes = () => {
  const company = useCompanyStore((state) => state.company);

  const { data, isFetching } = useQuery({
    queryKey: ["getOperationTypes"],
    queryFn: async () => {
      const raw = await getListOperationTypes();
      return formatSelectAdapter(raw.data);
    },
    initialData: [],
  });

  return {
    data,
    isFetching,
  };
};
