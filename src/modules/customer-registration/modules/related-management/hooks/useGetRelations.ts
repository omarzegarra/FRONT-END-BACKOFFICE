import { useState } from 'react'
import { useRelatedStore } from '../store/useRelatedStore';
import { useQuery } from '@tanstack/react-query';
import { getRelatedList } from '../services/related-management.service';
import { mapRelatedToFormat } from '../adapter/related-management.adapter';
import { useAuthStore } from '@global/store/auth/useAuthStore';
import { useNavigationStore } from 'modules/navigation/store/useNavigationStore';

export const useGetRelations = () => {
   const urlParams = useRelatedStore((state) => state.urlParams);
   const setUrlPage = useRelatedStore((state) => state.setPageParams);
   const [totalPages, setTotalPages] = useState(0);
   const [totalElement, setTotalElement] = useState(0);

   const codUsuario = +useAuthStore((state) => state.code);
   const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
   const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const { data: relatedList = [], isFetching: isFetchingRelatedList, isLoading: isLoadingRelatedList } = useQuery({
    queryKey: ["related-list", {...urlParams}],
    queryFn: async () =>{
        const raw = await getRelatedList(urlParams, { codUsuario, codModulo, codOpcion });
        setTotalPages(raw.data.totalPages);
        setTotalElement(raw.data.total);
        return mapRelatedToFormat(raw.data.data);
    },
    enabled: !!codUsuario && !!codModulo && !!codOpcion,
  });

  return {
    relatedList,
    isFetchingRelatedList,
    isLoadingRelatedList,
    totalPages,
    totalElement,
    setUrlPage,
    page: urlParams.page,
    size: urlParams.size
  }
}
