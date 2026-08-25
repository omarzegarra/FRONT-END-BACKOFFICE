import { INITIAL_VALUES_URL } from "../../../const/SetupFundConst";
import { useDownloadExcelSetupFund } from "../../../hooks/useExportSetupInfo";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";

export const useSetupCommissionFilters = () => {

  const { setRegimeType, regimeType, modalCommConfigForm, setUrlSearchPagParams,
    setUrlSearchPagParams2, setUrlSearchPagParams3 } = useSetupFundContext();
  const { downloadExcel } = useDownloadExcelSetupFund();

  const handleOnChange = (data: string) => {
    setUrlSearchPagParams(INITIAL_VALUES_URL)
    setUrlSearchPagParams2(INITIAL_VALUES_URL)
    setUrlSearchPagParams3(INITIAL_VALUES_URL)
    setRegimeType(data);
  };

  const handleOnExport = () => {
      downloadExcel(regimeType)    
  }; 

  return {
    handleOnChange,
    handleOnExport,
    regimeType,
    modalCommConfigForm
  };
};
