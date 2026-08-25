import { useCompanyStore } from "../registration-card/company-type/store/useCompanyStore";
import { useProxyDataNaturalStore } from "../registration-card/natural-person/modules/proxy-data-natural/store/useProxyDataNaturalStore";
import { usePercentageParticipationStore } from "../registration-card/percentege-participation/store/usePercentageParticipation";
import { useCoriliLinkageAccountStore } from "../registration-card/person-type/store/useCoriliLinkageAccount";
import { useTypeAccountStore } from "../registration-card/person-type/store/useTypeAccountStore";
import { useTypePersonStore } from "../registration-card/person-type/store/useTypePersonStore";
import { useTypeProductStore } from "../registration-card/product-type/store/useTypeProductStore";
import { useClientRegisterStore } from "../store/useClientRegisterStore";
import { set } from 'react-hook-form';

export const usePreviusStepsRegister = () => {
  const setCompany = useCompanyStore((state) => state.setValues);
  const setCustomerCode = useClientRegisterStore(
    (state) => state.setInitialValues
  );
  const setTypePerson = useTypePersonStore((state) => state.setInitialState);
  const setCompletedTypePerson = useTypePersonStore(
    (state) => state.setIsCompleted
  );
  const setTypeAccount = useTypeAccountStore((state) => state.setInitialValues);
  const setCompletedTypeAccount = useTypeAccountStore(
    (state) => state.setIsCompleted
  );

  const setCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setInitialValues
  );
  const setCompletedCorilLinkage = useCoriliLinkageAccountStore(
    (state) => state.setIsCompleted
  );
  const setTypeProduct = useTypeProductStore((state) => state.setInitialState);
  const setCompletedTypeProduct = useTypeProductStore(
    (state) => state.setIsCompleted
  );
  const setPercentageParticipants = usePercentageParticipationStore(
    (state) => state.setInitialValues
  );
  const setCurrentParticipant = usePercentageParticipationStore(
    (state) => state.setCurrentParticipant
  );
  const setProxyData = useProxyDataNaturalStore(
      (state) => state.setInitialValues
    );
  const setCompletedPercentageParticipants = usePercentageParticipationStore(
    (state) => state.setIsCompleted
  );

  return {
    setCompany,
    setCustomerCode,
    setTypePerson,
    setCompletedTypePerson,
    setTypeAccount,
    setCompletedTypeAccount,
    setCorilLinkage,
    setCompletedCorilLinkage,
    setTypeProduct,
    setCompletedTypeProduct,
    setPercentageParticipants,
    setCurrentParticipant,
    setCompletedPercentageParticipants,
    setProxyData
  };
};
