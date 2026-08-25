import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { uploadDocumentConvocatoria } from "../service/convocatoria.service";
import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";

export const useUploadDocConvocatoria = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const { modalUploadDocConv } = useConvocatoriaContext()

    const { mutateAsync, isPending: isPendingUpload, isSuccess } = useMutation({
        mutationFn: async (body: FormData) => {
            setLoader(true);
            const response = await uploadDocumentConvocatoria(body);
            return response;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getGestionConv"]
            });
            toast.success(data.message);
            modalUploadDocConv.closeModal()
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