import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTributaryPooledCustomer } from "modules/customer-registration/services/customer-registration.service";
import { toast } from "react-toastify";

export const useGetTributaryPooledCustomer = (typeAccount?: string) => {
  const {
    data: dataTributariesPooled = [],
    isFetching: isFetchingTributariesPooled,
  } = useQuery({
    queryKey: ["getTributaryPooledCustomer"],
    queryFn: async () => {
      const response = await getTributaryPooledCustomer();
      if (!response.status) {
        toast.error("Error al obtener los clientes tributarios agrupados");
        return [];
      }
      const data = selectCatalogFormatData(response.data);
      const format = selectCatalogAdapter(data);
      return format;
    },
    enabled: typeAccount === "2",
  });

  return {
    dataTributariesPooled,
    isFetchingTributariesPooled,
  };
};
