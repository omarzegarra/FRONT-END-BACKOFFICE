import { useMutation } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader";
import { uploadSignedContract } from "../services/client-fundexp.service";
import { IContractRequest } from "../interfaces/client-fundexp.interface";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";

export const useUploadSignedContract = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: uploadSignedContractAsync } = useMutation({
        mutationFn: async (body: IContractRequest) => {
            setLoader(true);
            const response = await uploadSignedContract(body);
            return response;
        },
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["getContractsByDecision"]
            })
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        uploadSignedContractAsync
    };
}
