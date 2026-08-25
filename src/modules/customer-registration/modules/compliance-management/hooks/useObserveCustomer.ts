import { useMutation } from "@tanstack/react-query";
import { observeCustomer } from "../service/compliance.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
interface IObserveCustomer {
  customerCode: string;
  company: string;
}

export const useObserveCustomer = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onObserveCustomer } = useMutation({
    mutationKey: ["observe-customer"],
    mutationFn: async ({ company, customerCode }: IObserveCustomer) => {
      setLoader(true);
      return await observeCustomer(customerCode, company);
    },
    onError: (error) => {
      toast.error(error.message || "Error al observar al cliente");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onObserveCustomer,
  };
};
