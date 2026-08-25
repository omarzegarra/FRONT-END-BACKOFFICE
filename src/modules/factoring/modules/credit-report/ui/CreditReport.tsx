"use client";

import { DocumentUploadIcon } from "@global/icons";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { ReportHeader } from "./components/ReportHeader";
import { ReportBody } from "./components/ReportBody";
import { useCreditReport } from "../hooks/useCreditReport";

// min-h-[calc(100vh-20rem)]

export const CreditReport = () => {
  const { onGoBack } = useCreditReport();
  return (
    <section className="max-w-7xl w-full mx-auto bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8">
      <header className="relative w-full">
        <button
          className="flex items-center gap-2 cursor-pointer justify-center mb-4 absolute left-0 top-0"
          type="button"
          onClick={onGoBack}
        >
          <ArrowBackIcon />
          <span className="text-blue-400 hidden font-medium lg:text-base lg:block">
            Anterior
          </span>
        </button>
        <h2 className="text-blue-300 font-bold text-xl md:text-2xl text-center">
          Reporte de crédito
        </h2>
        <button
          type="button"
          className="text-blue-200 flex items-center justify-center gap-2.5 absolute right-0 top-0 px-2 py-2 rounded-[10px] bg-white border-2 border-blue-200 hover:bg-blue-200 hover:text-white transition-all duration-300 md:px-4"
        >
          <span className="hidden text-base font-medium md:block">
            Exportar PDF
          </span>
          <DocumentUploadIcon />
        </button>
      </header>
      <div className="mt-4 w-full">
        <ReportHeader />
        <ReportBody />
      </div>
    </section>
  );
};
