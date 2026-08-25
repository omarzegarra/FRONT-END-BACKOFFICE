'use client';

import { useAppliedOperationsReport } from "./hooks/useAppliedOperationsReport";
import { AppliedOperationsReportFilterBox } from "./ui/AppliedOperationsReportFilterBox";
import { AppliedOperationsReportTable } from "./ui/AppliedOperationsReportTable";

export const AppliedOperationsReportContainer = () => {
  const {
    control,
    dataTable,
    page,
    size,
    totalItems,
    totalPages,
    isFetchingDataTable,
    isGeneratingReport,
    handleSubmitFilters,
    handleClean,
    handleGenerateReport,
    setUrlParams,
  } = useAppliedOperationsReport();

  return (
    <div className='w-full space-y-5 pt-5'>
      <AppliedOperationsReportFilterBox
        control={control}
        submitFilters={handleSubmitFilters}
        handleClean={handleClean}
        handleGenerateReport={handleGenerateReport}
        isGeneratingReport={isGeneratingReport}
      />

      <section className='space-y-4 rounded-[20px] border border-[#E7EEF9] bg-[#F7F8FE] p-4 shadow-[0_8px_24px_rgba(17,100,231,0.04)]'>
        <AppliedOperationsReportTable
          data={dataTable}
          isLoading={isFetchingDataTable}
          page={page}
          size={size}
          totalItems={totalItems}
          totalPages={totalPages}
          setUrlParams={setUrlParams}
        />
      </section>
    </div>
  );
};