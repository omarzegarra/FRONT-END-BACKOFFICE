import { useQuery } from '@tanstack/react-query'
import { getRelatedById } from '../services/related-management.service'
import { useModalRelatedState } from '../store/useModalRelatedState';
import { mapToRelatedToFormat } from '../adapter/related-management.adapter';

export const useGetRelatedById = () => {
  const currentRelated = useModalRelatedState((state) => state.currentRelated);

  const {data: related, isFetching: isFetchingRelated} = useQuery({
    queryKey: ['getRelatedById', { id: currentRelated?.id }],
    queryFn: async () => {
        const raw = await getRelatedById(currentRelated.id)
        return mapToRelatedToFormat(raw.data)
    },
    enabled: !!currentRelated?.id,
    initialData: {
        companyCode: '',
        documentNumber: '',
        documentType: 0,
        endDate: '',
        fullName: '',
        linkageId: 0,
        linkageTypeId: '',
        personId: 0,
        positionId: 0,
        relationId: '',
        startDate: '',
        countryCode: '',
        status: '',
        participationPercentage: 0,
        linkedCompanies: []
    }
  })

  return {
    related,
    isFetchingRelated
  }
}
