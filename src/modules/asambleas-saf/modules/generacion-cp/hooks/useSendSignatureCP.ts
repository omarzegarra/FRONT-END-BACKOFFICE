import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IGenCartaPoderResp } from "../interface/generador-cp.interface";
import { sendSignatureCP } from "../service/generador-cp.service";
import { toast } from "react-toastify";

export const useSendSignatureCP = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync } = useMutation({
        mutationFn: async (body: IGenCartaPoderResp) => {
            setLoader(true);
            const response = await sendSignatureCP(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getClientesCartaPoder"]
            });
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
        mutateAsync
    };
}