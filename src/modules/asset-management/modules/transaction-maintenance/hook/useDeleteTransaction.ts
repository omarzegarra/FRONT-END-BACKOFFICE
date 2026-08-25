import { useLoaderStore } from '@global/store/loader/useLoader'
import { useMutation } from '@tanstack/react-query'
import { deleteTransaction } from '../services/transaction.service'
import { toast } from 'react-toastify'
import { queryClient } from '@global/providers'

export const useDeleteTransaction = () => {

  const setLoader = useLoaderStore((state) => state.setLoader)

  const { mutateAsync:onDeleteTransaction } = useMutation({
    mutationKey: ['deleteTransaction'],
    mutationFn: async (transactionId: string) => {
      setLoader(true)
      return deleteTransaction(transactionId)
    },
    onSuccess: (response) => {
      toast.success(response.message || 'Transacción eliminada correctamente')
      queryClient.invalidateQueries({
        queryKey: ['transactions']
      });
    },
    onError: (error) => {
      toast.error(error.message || 'Error al eliminar la transacción')
    },
    onSettled: () => {
      setLoader(false)
    }
  })
  
  return {
    onDeleteTransaction
  }
}
