import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IGenCartaPoderResp, IGenerateCPResp } from "../interface/generador-cp.interface";
import { generateCartaPoder } from "../service/generador-cp.service";
import { toast } from "react-toastify";

export const useGenerateCartaPoder = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync: generateCPIndividualAsync } = useMutation({
        mutationFn: async (body: IGenCartaPoderResp) => {
            setLoader(true);
            const response = await generateCartaPoder(body);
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
        generateCPIndividualAsync
    };
}