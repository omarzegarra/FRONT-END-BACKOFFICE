import { CompanyType } from "@global/constants/enums";
import { useQuery } from "@tanstack/react-query";
import {
  formatGetListAuthorized,
  selectCatalogAdapter,
  selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import {
  getCorilLinkByCompany,
  getListAuthorized,
} from "modules/customer-registration/services/customer-registration.service";
import { useCorilLinkData } from "./useCorilLinkData";

export const useCorilLink = () => {
  const company = useCompanyStore((state) => state.company);

  const { data: corilLinkData = [], isFetching: isFetchingCorilLink } =
    useCorilLinkData(company);


  const {
    data: corilAuthorizedData = [],
    isFetching: isFetchingCorilAuthorized,
  } = useQuery({
    queryKey: ["coril-authorized-lis"],
    queryFn: async () => {
      const response = await getListAuthorized(company);
      const data = formatGetListAuthorized(response.data);
      return data;
    },
    enabled:
      company !== "" &&
      (company === CompanyType.SAB || company === CompanyType.SAF),
  });

  return {
    corilLinkData,
    isFetchingCorilLink,
    corilAuthorizedData,
    isFetchingCorilAuthorized,
    company,
  };
};
