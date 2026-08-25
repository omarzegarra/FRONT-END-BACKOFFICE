import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getLastLoteSignCPByUser } from "../service/generador-cp.service";
import { toast } from "react-toastify";
import { IGetLoteSignCPResponse } from "../../clientes/interface/clients.interface";

export const useGetLoteSignCP = () => {

    const user = useAuthStore((state) => state.user);
    const setLoader = useLoaderStore((state) => state.setLoader);
    //const queryClient = useQueryClient();

    const { mutateAsync: getLastLoteSign, data: loteSignCp } = useMutation({
        mutationFn: async (user: string) => {
            setLoader(true);
            const response = await getLastLoteSignCPByUser(user);
            return response;
        },
        onSuccess: (data) => {
            //toast.success(data.message);
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        getLastLoteSign,
        loteSignCp
    };
}