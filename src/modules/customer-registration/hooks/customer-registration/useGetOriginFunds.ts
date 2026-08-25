import { CompanyType } from "@global/constants/enums";
import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
  selectCatalogProfileFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useEmploymentDataStore } from "modules/customer-registration/registration-card/natural-person/modules/employment-data/store/useEmploymentDataStore";
import { formatByLaborSituation } from "modules/customer-registration/registration-card/natural-person/modules/statement-source-funds/adapter/format-statement-source-funds.adapter";
import { useTypeAccountStore } from "modules/customer-registration/registration-card/person-type/store/useTypeAccountStore";
import {
  getOriginFunds,
  getOriginFundsST,
  getTypeOperation,
  getTypeRixProfile,
} from "modules/customer-registration/services/customer-registration.service";

export const useGetOriginFunds = () => {
  const compnay = useCompanyStore((state) => state.company);
  const typeLaborSituation = useEmploymentDataStore(
    (state) => state.initialValues.employmentStatus
  );

  const typeAccount = useTypeAccountStore(
    (state) => state.initialValues.typeAccount)

  const { data: originFundsData = [], isFetching: isFetchingOriginFunds } =
    useQuery({
      queryKey: ["origin-funds"],
      queryFn: async () => {
        const data = await getOriginFunds();
        const formatData = selectCatalogFormatData(data.data);
        const selectFormat = selectCatalogAdapter(formatData);
        let returnFormat = selectFormat;
        typeAccount === "1"
          ? (returnFormat = formatByLaborSituation(
              typeLaborSituation,
              selectFormat
            ))
          : (returnFormat = selectFormat);
        return returnFormat;
      },
    });

  const { data: originFundsDataST = [], isFetching: isFetchingOriginFundsST } =
    useQuery({
      queryKey: ["origin-funds-st"],
      queryFn: async () => {
        const data = await getOriginFundsST();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
    });

  const { data: typeOperationData = [], isFetching: isFetchingTypeOperation } =
    useQuery({
      queryKey: ["type-operation"],
      queryFn: async () => {
        const data = await getTypeOperation();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
      enabled: compnay === CompanyType.SAB,
    });

  const { data: rixProfileData = [], isFetching: isFetchingRixProfile } =
    useQuery({
      queryKey: ["rix-profile"],
      queryFn: async () => {
        const data = await getTypeRixProfile();
        const formatData = selectCatalogProfileFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
      enabled: compnay === CompanyType.SAB || compnay === CompanyType.SAF,
    });

  return {
    originFundsData,
    isFetchingOriginFunds,
    originFundsDataST,
    isFetchingOriginFundsST,
    rixProfileData,
    isFetchingRixProfile,
    typeOperationData,
    isFetchingTypeOperation,
  };
};
