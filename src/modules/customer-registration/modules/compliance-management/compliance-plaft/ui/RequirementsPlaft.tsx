import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { Skeleton, Tooltip } from "@mui/material";
import { DocumentDownloadIcon } from "@global/icons";
import { useRequirementsPlaft } from "./useRequirementsPlaft";
import { HolderAcordion } from "./components/HolderAcordion";
import { BeneficiaryAcordion } from "./components/BeneficiaryAcordion";
import { IndependentSearch } from "./components/IndependentSearch";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { cn } from "@global/utils/mergeClasses";
import { StatusCustomer } from "modules/customer-registration/consts/enum";
import { ModalSenDigitalSiganture } from "modules/customer-registration/components/ModalSenDigitalSiganture";
import { ModalApproveCustomer } from "modules/customer-approval/components/ModalApproveCustomer";
import { useApproveComplianceForm } from "../hooks/useApproveCompliance";
import { ModalOpenFileApproveCompliance } from "modules/customer-approval/components/ModalFilesApprove";

export const RequirementsPlaft = () => {
  const {
    customer,
    setShowRequeriments,
    customerData,
    isFetchingCustomerData,
    formIndependentSearch,
    onSubmit,
    isPendingSearchPrecedent,
    dataDocuments,
    isPendingDocuments,
    isFetchingDocumentReniec,
    isFetchingDocumentCE,
    modalPDF,
    pdfUrl,
    handleDownloadCardInformation,
    openObservations,
    onApproveObservationObs,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    files,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved
  } = useRequirementsPlaft();

  const {handleSendApproveCustomer} = useApproveComplianceForm()
  const handleApproveCustomer = async () => {
    await handleSendApproveCustomer()
    onCloseModalApproveCompliance()
  }

  return (
    <>
      {modalPDF.open && (
        <FilePreview
          open={modalPDF.open}
          handleClose={modalPDF.closeModal}
          fileUrl={pdfUrl}
        />
      )}
      {isOpenModalApproveCompliance && (
        <ModalApproveCustomer
          open={isOpenModalApproveCompliance}
          onClose={onCloseModalApproveCompliance}
          titleMessage="¿Está seguro que desea aprobar?"
          handleConfirmApprove={handleApproveCustomer}
        />
      )}
      {isOpenModalFileApproved  && (
        <ModalOpenFileApproveCompliance
          open={isOpenModalFileApproved}
          onClose={onCloseModalApproveCompliance}
          titleMessage="¿Está seguro que desea aprobar?"
          files={files}
        />
      )}
      <div className="bg-white px-10 py-7 xl:mt-6 xl:max-w-[1110px] xl:mx-auto xl:rounded-lg xl:border xl:border-blue-500">
        <button
          className="flex items-center gap-[10px] cursor-pointer text-blue-400 font-medium text-base"
          onClick={() => setShowRequeriments(false)}
          type="button"
        >
          <ArrowBackIcon />
          Anterior
        </button>
        <div className="flex flex-col items-center">
          <h2 className="font-medium text-lg text-blue-400 text-center">
            Reporte Detallado de Requisitos
          </h2>
          {/* <button
            className="flex items-center justify-center w-[44px] h-[34px] p-3  rounded-lg bg-blue-200 mr-2"
            type="button"
            onClick={handleDownloadCardInformation}
          >
            <DocumentDownloadIcon />
          </button> */}
          <Tooltip title={'Ver reporte LAFT del cliente'} arrow placement="bottom">
              <button
                className="flex items-center justify-center w-[44px] h-[34px] p-3  rounded-lg bg-blue-200 mr-2"
                type="button"
                onClick={handleDownloadCardInformation}
              >
                <DocumentDownloadIcon />
              </button>
          </Tooltip>
        </div>


<div
  className={cn("flex justify-center mt-5", {
    "justify-between": customer?.statusType === StatusCustomer.REVISION || customer?.statusType === "0",
  })}
>
  {/* Contenedor principal */}
  <div className="flex items-center text-blue-400 font-medium text-lg">
    {/* Botón centrado verticalmente */}


    {/* Texto en columna */}
    <div className="flex flex-col">
      <div className="flex items-center">
        <strong>Requisitos:</strong>
        <span className="ml-2">
          {customerData?.accountName ?? "--"}
        </span>
      </div>

      <div className="flex items-center mt-2">
        <strong>Fecha análisis:</strong>
        <span className="ml-2">{customerData?.holder?.personalData?.analysisDate?? "--"}</span>
      </div>
      <div className="flex justify-center mt-2">
          {
            files?.length > 0 ? (
              <button
              type="button"
              onClick={onOpenModalFileApproved}
              className="border border-blue-200 rounded-lg px-4 py-2 text-blue-200 text-base font-medium h-3/4"
            >
              Archivos de aprobación
            </button>
            )  : null
          }
      </div>
    </div>
  </div>
  

  {(customer?.statusType === StatusCustomer.REVISION || customer?.statusType === "0") && (
    <div className="flex gap-4">
      <button
        type="button"
        onClick={onOpenModalApproveCompliance}
        // () => onApproveObservationObs()
        className="border border-blue-200 rounded-lg px-4 py-2 bg-blue-200 text-white text-base font-medium h-3/4"
      >
        Aprobar
      </button>
      <button
        type="button"
        onClick={openObservations}
        className="border border-blue-200 rounded-lg px-4 py-2 text-blue-200 text-base font-medium h-3/4"
      >
        Observar
      </button>
    </div>
  )}
</div>



        <div className="flex flex-col gap-5 mt-10">
          {isFetchingCustomerData || isPendingSearchPrecedent ? (
            <>
              <Skeleton variant="rectangular" width="100%" height="44px" />
              <Skeleton variant="rectangular" width="100%" height="44px" />
              <Skeleton variant="rectangular" width="100%" height="44px" />
            </>
          ) : customerData ? (
            <>
              {customerData?.holder && (
                <HolderAcordion holder={customerData?.holder} />
              )}
              {customerData?.beneficiaries && (
                <BeneficiaryAcordion
                  title="BENEFICIARIOS"
                  beneficiary={customerData?.beneficiaries}
                />
              )}
              {customerData?.proxies && (
                <BeneficiaryAcordion
                  title="REPRESENTANTES"
                  beneficiary={customerData?.proxies}
                  isBeneficiary={false}
                />
              )}
            </>
          ) : null}
        </div>
        <IndependentSearch
          formProps={formIndependentSearch}
          onSubmit={onSubmit}
          isPendingSearchPrecedent={isPendingSearchPrecedent}
          dataDocuments={dataDocuments}
          isPendingDocuments={isPendingDocuments}
          isPendingReniec={isFetchingDocumentReniec || isFetchingDocumentCE}
        />
      </div>
    </>
  );
};
