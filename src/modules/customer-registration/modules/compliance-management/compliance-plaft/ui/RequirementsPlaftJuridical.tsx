"use client";

import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { DocumentDownloadIcon } from "@global/icons";
import { Skeleton } from "@mui/material";
import { AccordionHeader } from "./components/requirements-plaft-juridical/AccordionHeader";
import { BeneficiaryCard } from "./components/requirements-plaft-juridical/BeneficiaryCard";
import { RequirementBlock } from "./components/requirements-plaft-juridical/RequirementBlock";
import { useRequirementsJuridical } from "../../hooks/useRequirementsJuridical";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { StatusCustomer } from "modules/customer-registration/consts/enum";
import { ModalApproveCustomer } from "modules/customer-approval/components/ModalApproveCustomer";
import { ModalOpenFileApproveCompliance } from "modules/customer-approval/components/ModalFilesApprove";
import { useApproveComplianceForm } from "../hooks/useApproveCompliance";

export const RequirementsPlaftJuridical = () => {
  const {
    setShowRequeriments,
    accordionSections,
    toggleSection,
    isSectionExpanded,
    customerCode,
    customerName,
    collapsedSections,
    isFetchingRequirementsCompliancePJ,
    handleDownloadCardInformation,
    modalPDF,
    pdfUrl,
    customer,
    openObservations,
    files,
    isOpenModalApproveCompliance,
    onOpenModalApproveCompliance,
    onCloseModalApproveCompliance,
    isOpenModalFileApproved,
    onOpenModalFileApproved,
    onCloseModalFileApproved,
  } = useRequirementsJuridical();

  const { handleSendApproveCustomer } = useApproveComplianceForm();

  const handleApproveCustomer = async () => {
    await handleSendApproveCustomer();
    onCloseModalApproveCompliance();
  };

  const canReview = customer?.statusType === StatusCustomer.REVISION;

  return (
    <main className="min-h-screen bg-[#F4F4FC] pb-16">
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

      {isOpenModalFileApproved && (
        <ModalOpenFileApproveCompliance
          open={isOpenModalFileApproved}
          onClose={onCloseModalFileApproved}
          titleMessage="Archivos adicionales de aprobación"
          files={files}
        />
      )}

      <section className="mx-auto mt-20 w-[calc(100%-48px)] max-w-[1320px] rounded-3xl bg-white px-4 sm:px-10 py-8 xl:px-11">
        <button
          type="button"
          onClick={() => setShowRequeriments(false)}
          className="flex items-center gap-3 text-base font-bold text-blue-400"
        >
          <ArrowBackIcon />
          Regresar
        </button>

        <header className="mt-5 flex flex-col items-center gap-5 text-center text-blue-400">
          <h1 className="text-lg font-bold">Reporte Detallado de Requisitos</h1>
          <div className="flex flex-col md:flex-row items-center gap-4 text-lg">
            {isFetchingRequirementsCompliancePJ ? (
              <Skeleton variant="rectangular" width="44px" height="44px" />
            ) : (
              <span
                className="flex h-9 w-11 items-center justify-center rounded-lg bg-blue-200 text-white cursor-pointer"
                onClick={handleDownloadCardInformation}
              >
                <DocumentDownloadIcon sx={{ width: 22, height: 22 }} />
              </span>
            )}

            <p>
              <strong>Requisitos:</strong>{" "}
              {isFetchingRequirementsCompliancePJ
                ? "--"
                : `${customerCode} ${customerName}`}
            </p>
          </div>
        </header>

        {!isFetchingRequirementsCompliancePJ && (
          <div className="mt-5 flex flex-col items-center gap-3">
            {files?.length > 0 && (
              <button
                type="button"
                onClick={onOpenModalFileApproved}
                className="border border-blue-200 rounded-lg px-4 py-2 text-blue-200 text-base font-medium"
              >
                Archivos de aprobación
              </button>
            )}

            {canReview && (
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={onOpenModalApproveCompliance}
                  className="border border-blue-200 rounded-lg px-4 py-2 bg-blue-200 text-white text-base font-medium"
                >
                  Aprobar
                </button>
                <button
                  type="button"
                  onClick={openObservations}
                  className="border border-blue-200 rounded-lg px-4 py-2 text-blue-200 text-base font-medium"
                >
                  Observar
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 space-y-6">
          {isFetchingRequirementsCompliancePJ ? (
            <>
              <Skeleton variant="rectangular" width="100%" height="44px" />
              <Skeleton variant="rectangular" width="100%" height="44px" />
              <Skeleton variant="rectangular" width="100%" height="44px" />
            </>
          ) : (
            accordionSections.map((section) => {
              const isExpanded = isSectionExpanded(section.key);

              return (
                <section key={section.key} className="space-y-4">
                  <AccordionHeader
                    title={section.title}
                    expanded={isExpanded}
                    hasConflict={section.hasConflict}
                    onClick={() => toggleSection(section.key)}
                  />

                  {isExpanded && section.type === "requirements" && (
                    <div className="space-y-11 px-4">
                      {section.sections.map((requirementSection) => (
                        <RequirementBlock
                          key={requirementSection.title}
                          {...requirementSection}
                        />
                      ))}
                    </div>
                  )}

                  {isExpanded && section.type === "cards" && (
                    <div className="space-y-4">
                      {section.cards.map((card, index) => (
                        <BeneficiaryCard
                          key={card.title}
                          {...card}
                          expanded={index === 0}
                        />
                      ))}
                    </div>
                  )}
                </section>
              );
            })
          )}

          {!isFetchingRequirementsCompliancePJ && (
            <div className="space-y-6 pt-2">
              {collapsedSections.map((title) => (
                <AccordionHeader key={title} title={title} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
