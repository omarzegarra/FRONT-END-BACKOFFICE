import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadSignedCPoder } from "../service/generador-cp.service";
import { toast } from "react-toastify";

export const useUploadSignedCP = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const { mutateAsync, isPending: isPendingUpload, isSuccess } = useMutation({
        mutationFn: async (body: FormData) => {
            setLoader(true);
            const response = await uploadSignedCPoder(body);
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
        mutateAsync,
        isPendingUpload,
        isSuccess
    }
}