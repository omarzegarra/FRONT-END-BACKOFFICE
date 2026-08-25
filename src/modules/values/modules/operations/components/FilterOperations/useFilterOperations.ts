import { useModal } from "@global/hooks/useModal";
import { useFilter } from "modules/values/components/FiltersBox/useFilter";
import { useRouter } from "next/navigation";

export const useFilterOperations = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    isFetchingCustomers,
    setSeachCustomer,
    seachCustomer,
    dataRequired,
    isFetchingRequired,
    setSearchRequired,
    company,
    dateStart,
    handleResetForm,
    watchAllFields,
    onExportExcel,
    isPendingExcel,
    selectRow,
  } = useFilter();

  const router = useRouter();

  const massiveApproval = useModal();

  const onRedirectMassiveApproval = () => {
    router.push(
      `/intranet/agente-de-bolsa/mantenimiento-valores-operacionales/aprobacion-masiva/${selectRow[0].companyCode}/${selectRow[0].letterCode}/`
    );
  };

  const onConfirmMassiveApproval = () => {
    onRedirectMassiveApproval();
    massiveApproval.closeModal();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    isFetchingCustomers,
    setSeachCustomer,
    seachCustomer,
    dataRequired,
    isFetchingRequired,
    setSearchRequired,
    company,
    dateStart,
    handleResetForm,
    watchAllFields,
    onExportExcel,
    isPendingExcel,
    massiveApproval,
    selectRow,
    onRedirectMassiveApproval,
    onConfirmMassiveApproval,
  };
};
