import { useState } from "react";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getClienteCartaPoder, getUserSignerInfo } from "../service/generador-cp.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useUserContractInfo = () => {
    
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: getUserContractInfoAsync } = useMutation({
        mutationFn: async (contractId: string) => {
            setLoader(true);
            const response = await getUserSignerInfo(contractId);
            return response;
        },
        onSuccess: (data) => {
            //toast.success(data.message);
            if (data) {
                window.open(data.data[0].signUrlKeynua, "_blank");
            }
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        getUserContractInfoAsync
    };
}