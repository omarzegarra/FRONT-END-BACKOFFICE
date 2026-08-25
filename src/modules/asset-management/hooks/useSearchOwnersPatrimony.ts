import { useQuery } from "@tanstack/react-query";
import { searchOwnersAssetManagement } from "../services/asset-management.service";

export const useSearchOwnersPatrimony = (search: string) => {
  const { data, isFetching: isFetchingSearchOwners } = useQuery({
    queryKey: ['search-owners-asset-management', { search }],
    queryFn: async () => {
      const raw = await searchOwnersAssetManagement(search);
      return raw.data;
    },
    initialData: [],
  });

  const ownersSearchListRaw = data ?? [];

  const ownersSearchList = ownersSearchListRaw.map((item) => ({
    label: `${item.code || '-'} - ${item.fullName}`,
    value: String(item.id),
  }));

  return {
    ownersSearchList,
    ownersSearchListRaw,
    isFetchingSearchOwners,
  };
};