import { INITIAL_VALUES_URL } from "../../../const/SetupFundConst";
import { useDownloadExcelSetupFund } from "../../../hooks/useExportSetupInfo";
import { useSetupFundContext } from "../../../provider/SetupFundProvider";

export const useSetupOtherConfigFilters = () => {

  const { setRegimeType, setUrlSearchPagParams, setUrlSearchPagParams2,
    setUrlSearchPagParams3, regimeType } = useSetupFundContext();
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
  };
};
