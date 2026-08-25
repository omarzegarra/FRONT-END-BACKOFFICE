import { useImportantFactsCatalogs } from "./useImportantFactsCatalogs";
import { useImportantFactsRecords } from "./useImportantFactsRecords";
import { useImportantFactsFunds } from "./useImportantFactsFunds";

export const useImportantFacts = () => {
  const catalogs = useImportantFactsCatalogs();
  const records = useImportantFactsRecords(catalogs.form);
  const funds = useImportantFactsFunds(catalogs.form, records.handleSubmit);

  return {
    // Catalog options and filter state
    optionsAnio: catalogs.optionsAnio,
    optionsMes: catalogs.optionsMes,
    optionsEstados: catalogs.optionsEstados,
    optionsOferta: catalogs.optionsOferta,
    optionsFondos: catalogs.optionsFondos,
    loadingFondos: catalogs.loadingFondos,
    form: catalogs.form,
    setForm: catalogs.setForm,
    hdiOferta: catalogs.hdiOferta,
    fetchDataFondos: catalogs.fetchDataFondos,
    handleOfertaChange: catalogs.handleOfertaChange,

    // List state
    data: records.data,
    setData: records.setData,
    loading: records.loading,
    setLoading: records.setLoading,
    hasSearched: records.hasSearched,
    page: records.page,
    setPage: records.setPage,
    rowsPerPage: records.rowsPerPage,
    setRowsPerPage: records.setRowsPerPage,
    resetPagination: records.resetPagination,
    handleSubmit: records.handleSubmit,

    // Detail/edit funds state
    optionsFondosEdit: funds.optionsFondosEdit,
    setOptionsFondosEdit: funds.setOptionsFondosEdit,
    optionsFondosSinHDIEdit: funds.optionsFondosSinHDIEdit,
    setOptionsFondosSinHDIEdit: funds.setOptionsFondosSinHDIEdit,
    pageFsinHDI: funds.pageFsinHDI,
    setPageFsinHDI: funds.setPageFsinHDI,
    rowsPerPageFsinHDI: funds.rowsPerPageFsinHDI,
    setRowsPerPageFsinHDI: funds.setRowsPerPageFsinHDI,
    fundsUrlParams: funds.fundsUrlParams,
    setFundsUrlParams: funds.setFundsUrlParams,
    fundsTotalElements: funds.fundsTotalElements,
    setFundsTotalElements: funds.setFundsTotalElements,
    fundsTotalPages: funds.fundsTotalPages,
    setFundsTotalPages: funds.setFundsTotalPages,
    loadingFondosEdit: funds.loadingFondosEdit,
    isWithoutHdiRecord: funds.isWithoutHdiRecord,
    getCachedWithoutHdiFondos: funds.getCachedWithoutHdiFondos,
    getRecordFondosForView: funds.getRecordFondosForView,
    loadPaginatedFunds: funds.loadPaginatedFunds,
    updateFundsUrlParams: funds.updateFundsUrlParams,
    resetFundsUrlParams: funds.resetFundsUrlParams,
    getAllFondosForEdit: funds.getAllFondosForEdit,
    getAllFondosWithoutHdiForEdit: funds.getAllFondosWithoutHdiForEdit,
    getRecordFundsListing: funds.getRecordFundsListing,
    handleFsinHDI: funds.handleFsinHDI,
    changeFondoSinHDISelection: funds.changeFondoSinHDISelection,
    changeFondoSinHDISelectionAll: funds.changeFondoSinHDISelectionAll,
  };
};
