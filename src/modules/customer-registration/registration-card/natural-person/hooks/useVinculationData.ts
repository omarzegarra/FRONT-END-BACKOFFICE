import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { toast } from "react-toastify";
import { IVinculationDataBody } from "modules/customer-registration/interface/register-vinculation-data.interface";
import { registerVinculationData } from "modules/customer-registration/services/natural-person.service";

interface IVinculationData {
  setCompleted: (completed: boolean) => void;
}

export const useVinculationData = ({ setCompleted }:IVinculationData) => {
  const { nextStep } = useSteps();
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onVinculation } = useMutation({
    mutationKey: ["register-vinculation"],
    mutationFn: async (data: IVinculationDataBody) => {
      setLoader(true);
      return await registerVinculationData(data)
    },
    onSuccess: () => {
      setCompleted(true);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onVinculation
  };
};
