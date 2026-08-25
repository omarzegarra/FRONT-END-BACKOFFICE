import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getExceptionTypes } from "modules/customer-registration/services/customer-registration.service";

export const useGetExceptionTypes = () => {
  const { data = [], ...exceptionTypesQuery } = useQuery({
    queryKey: ["exception-types"],
    queryFn: async () => {
      const response = await getExceptionTypes();
      const format = selectCatalogFormatData(response.data);
      return selectCatalogAdapter(format);
    },
  });

  return {
    ...exceptionTypesQuery,
    data,
  };
};
