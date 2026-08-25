"use client";

import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { ButtonAccounting } from "modules/accounting/components/ButtonAccounting";
import { useUploadTIR } from "../hooks/useUploadTIR";
import { TableTimeLine } from "./TableTimeLine";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

export const UploadTIRContainer = () => {
  const {
    handleUploadTIR,
    isPendingUpload,
    isSuccess,
    dataTimeline,
    isFetchingTimeline,
    dateTir,
    filterTableTir,
		setUrlParamsTableTimeline
  } = useUploadTIR();

  return (
    <section className="max-w-7xl min-h-[calc(100vh-20rem)] mx-auto w-full bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col items-center gap-8">
      <h1 className="text-3xl font-bold">Cargar Vector PIP</h1>

      <div className="max-w-[500px] w-full">
        <BoxDropzone variant="primary" maxFiles={1} typeFile="xlsx">
          {({ files, isPending, handleClose }) => (
            <ButtonAccounting
              label="Cargar"
              className="mt-8"
              disabled={isPending || isPendingUpload}
              onClick={() => {
                handleUploadTIR(files[0]);
                handleClose();
              }}
            />
          )}
          
        </BoxDropzone>
      </div>
      {isFetchingTimeline ? (
        <div className="animate-pulse h-96 w-full rounded-lg bg-gray-200" />
      ) : dateTir ? (
        <>
          <TableTimeLine timeline={dataTimeline.timeline} />
          <div className="mt-[25px] mb-3 flex justify-between w-full">
            <TotalElementSelect
              totalElement={dataTimeline.totalElements}
              setUrlParams={setUrlParamsTableTimeline}
              size={filterTableTir.size}
              lastOpntion={dataTimeline.totalElements}
            />

            <PaginationTable
              totalPages={dataTimeline.totalPages}
              setUrlParams={setUrlParamsTableTimeline}
              pageParams={filterTableTir.page}
            />
          </div>
        </>
      ) : null}
    </section>
  );
};
