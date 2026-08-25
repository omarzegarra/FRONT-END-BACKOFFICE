import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useTypeProductStore } from "../../product-type/store/useTypeProductStore";
import { useCompanyStore } from "../../company-type/store/useCompanyStore";
import { useTypeAccountStore } from "../../person-type/store/useTypeAccountStore";
import { usePercentageParticipationStore } from "../../percentege-participation/store/usePercentageParticipation";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useCoriliLinkageAccountStore } from "../../person-type/store/useCoriliLinkageAccount";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";

export const useRequerimentsGeneralData = () => {

  const userCode = useAuthStore((state) => state.code);
  const typeProduct = useTypeProductStore(
    (state) => state.initialValues.typeProduct
  );
  const userName = useAuthStore((state) => state.user);
  const company = useCompanyStore((state) => state.company);
  const typeAccount = useTypeAccountStore((state) => state.initialValues);
  const corilLinkage = useCoriliLinkageAccountStore(
    (state) => state.initialValues
  )
  const pooledCustomer = usePercentageParticipationStore(
    (state) => state.currentParticipant
  );
  const mainCustomerPooled = usePercentageParticipationStore(
    (state) => state.initialValues.customer
  );
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const setClientCode = useClientRegisterStore(
    (state) => state.setInitialValues
  );
  const actionCard = useActionCardStore(state => state.actionCard);
  const setLoader = useLoaderStore((state) => state.setLoader);
  return {
    userCode,
    typeProduct,
    userName,
    company,
    typeAccount,
    pooledCustomer,
    mainCustomerPooled,
    clientCode,
    setClientCode,
    setLoader,
    corilLinkage,
    actionCard
  }
}
