import { useMutation, useQuery } from "@tanstack/react-query";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { approveObservation, getObservations } from "../service/observation.service";
import { formatObsertvations } from "../adapter/format-observations.adapter";
import { useMemo } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useObservations = () => {
  const { closeObservationPage, customer } = useConsultCard();

  const setLoader = useLoaderStore(state => state.setLoader)

  const { data: dataObservations, isFetching: isFetchingObservations } =
    useQuery({
      queryKey: ["get-observations", { customer }],
      queryFn: async () => {
        const response = await getObservations(
          String(customer.accountCode),
          customer.company
        );
        const data = formatObsertvations(response.data);
        return data;
      },
      initialData: {
        idChat: "",
        company: "",
        accountCode: "",
        customer: "",
        date: "",
        observations: [],
      },
      enabled: !!customer,
    });

  const hasRoleCompliance = useMemo(() => {
    if (dataObservations?.observations.length > 0) {
      return dataObservations.observations.some(
        (observation) => observation.role === "CUMPLIMIENTO"
      );
    }
    return false;
  }, [dataObservations]);

  return {
    closeObservationPage,
    customer,
    dataObservations,
    isFetchingObservations,
    hasRoleCompliance,
  };
};
