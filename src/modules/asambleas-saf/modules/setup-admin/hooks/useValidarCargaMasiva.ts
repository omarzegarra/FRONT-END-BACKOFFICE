import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { validarCargaMasivaAsamblea } from "../service/setup-asamblea.service";
import { toast } from "react-toastify";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";
import { formatAsambLogRespAdapter } from "../adapter/setup-asambleas.adapter";
import { INITIAL_VALUES_PAGINATION } from "../const";

export const useValidarCargaMasiva = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { setListCargaMasivaPagnbl, setListCargaMasivaTotal } = useSetupAsambleaContext();

    const { mutateAsync, isPending: isPendingUpload, isSuccess } = useMutation({
        mutationFn: async (body: FormData) => {
            setLoader(true);
            const response = await validarCargaMasivaAsamblea(body);
            return response;
        },
        onSuccess: (data) => {
            setListCargaMasivaTotal(data);
            let baseResponsePag = formatAsambLogRespAdapter(data, INITIAL_VALUES_PAGINATION);
            setListCargaMasivaPagnbl(baseResponsePag);
            toast.success(data.message);
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        mutateAsync,
        isPendingUpload,
        isSuccess
    }
}