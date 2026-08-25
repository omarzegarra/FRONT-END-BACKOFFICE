import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useLoaderStore } from "@global/store/loader/useLoader"
import { uploadInitialNomina } from "../services/fund-expiration.service"
import { toast } from "react-toastify"

export const useUploadInitialNomina = () => {
    const setLoader = useLoaderStore((state) => state.setLoader)
    const queryClient = useQueryClient()

    const { mutateAsync: uploadInitialNominaAsync } = useMutation({
        mutationFn: async (fundProcessId: string) => {
            setLoader(true)
            const response = await uploadInitialNomina(fundProcessId)
            return response
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["getExpirationConfigByFund"]
            })
            toast.success(data.message)
        },
        onError: (error) => {
            toast.error(error.message)
        },
        onSettled: () => {
            setLoader(false)
        }
    })

    return {
        uploadInitialNominaAsync
    }
}