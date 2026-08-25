import { useQuery } from "@tanstack/react-query";
import { AssetRegistrationDetailsDTO } from "../../interface/asset-management.interface";
import { getAssetRegistrationShowUpdate } from "../../services/asset-management.service";

export const useAssetRegistrationShowUpdate = (id: number, companyCode: number) => {
  return useQuery<AssetRegistrationDetailsDTO>({
    queryKey: ["asset-registration-show-update", id, companyCode],
    queryFn: () => getAssetRegistrationShowUpdate(id, companyCode).then((res) => res.data),
    enabled: !!id && !!companyCode,
  });
};