import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { Skeleton, Tooltip } from "@mui/material";
import { DocumentDownloadIcon } from "@global/icons";
import { useRequirementsPlaftNew } from "./useRequirementsPlaft.new";
import { HolderAcordion } from "./components/HolderAcordion";
import { HolderAcordionNew } from "./components/HolderAcordionNew";

import { BeneficiaryAcordion } from "./components/BeneficiaryAcordion";
import { BeneficiaryAcordionNew } from "./components/BeneficiaryAcordionNew";
import { IndependentSearch } from "./components/IndependentSearch";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { cn } from "@global/utils/mergeClasses";
import { StatusCustomer } from "modules/customer-registration/consts/enum";
import { ModalSenDigitalSiganture } from "modules/customer-registration/components/ModalSenDigitalSiganture";
import { ModalApproveCustomer } from "modules/customer-approval/components/ModalApproveCustomer";
import { useApproveComplianceForm } from "../hooks/useApproveCompliance";
import { ModalOpenFileApproveCompliance } from "modules/customer-approval/components/ModalFilesApprove";

export const RequirementsPlaftNew = () => {
  const {
    customer,
    setShowRequeriments,
    customerDataNew,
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
    onCloseModalFileApproved,
    handleUpdateLaftReport
  } = useRequirementsPlaftNew();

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
          onClose={onCloseModalFileApproved}
          titleMessage="Archivos adicionales de aprobación"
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
          <button
                type="button"
                onClick={handleUpdateLaftReport}
                // () => onApproveObservationObs()
                className="border border-blue-200 rounded-lg mt-3 px-4 py-2 bg-blue-200 text-white text-base font-medium h-3/4"
              >
                Actualizar y publicar reporte
          </button>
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
          {customerDataNew?.accountName ?? "--"}
        </span>
      </div>

      <div className="flex items-center mt-2">
        <strong>Fecha análisis:</strong>
        <span className="ml-2">{customerDataNew?.ownerPerson?.holder?.personalData?.analysisDate?? "--"}</span>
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
        ) : customerDataNew ? (
          <>
            {customerDataNew?.ownerPerson?.holder && (
              <HolderAcordionNew owner={customerDataNew.ownerPerson} />
            )}
 
            {customerDataNew?.ownerPerson?.apoderados && (
              <BeneficiaryAcordionNew
                title="APODERADOS"
                beneficiary={customerDataNew.ownerPerson.apoderados}
                isBeneficiary={false}
                isMancomuno={false}
                isApoderado={true}
              />
            )}

            {customerDataNew?.ownerPerson?.jointAccount && (
              <BeneficiaryAcordionNew
                title="CUENTAS MANCOMUNADAS"
                beneficiary={customerDataNew.ownerPerson.jointAccount}
                isBeneficiary={false}
                isMancomuno={true}
                isApoderado={false}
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
