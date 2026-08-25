import { useQuery } from '@tanstack/react-query'
import { useCompanyStore } from 'modules/customer-registration/registration-card/company-type/store/useCompanyStore'
import { getListOriginFunds } from 'modules/customer-registration/services/jurical-person.service'

export const useGetListFunds = () => {
    const company = useCompanyStore((state) => state.company);
  const { data, isFetching } = useQuery({
    queryKey: ['origin-funds-list', company],
    queryFn: async () => {
        const raw = await getListOriginFunds(company)
        return raw.data
    },
    initialData: [],
    enabled: company !== '',
  })
  
  return {
    data,
    isFetching
  }
}
