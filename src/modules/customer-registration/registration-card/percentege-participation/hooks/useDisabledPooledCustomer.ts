import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { deletePooledCustomer } from "modules/customer-registration/services/natural-person.service";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { toast } from "react-toastify";

interface IDisabledPooledCustomer {
  removePooledCustomer: () => void;
}

export const useDisabledPooledCustomer = ({
  removePooledCustomer,
}: IDisabledPooledCustomer) => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const customerCode = useClientRegisterStore((state) => state.clientCode);

  const action = useActionCardStore((state) => state.actionCard);

  const { mutateAsync } = useMutation({
    mutationKey: ["delete-pooled-customer"],
    mutationFn: async () => {
      if(action === "register") return;
      setLoader(true);
      return await deletePooledCustomer(customerCode);
    },
    onSuccess: () => {
      removePooledCustomer();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onRemovePooledCustomer:mutateAsync,
  };
};
