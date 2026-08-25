"use client";

import React from "react";
import { DocumentItem } from "./components/DocumentItem";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useDocumentsJuridica } from "./hooks/useDocumentsJuridica";
import { useDocumentsJuridicaLogic } from "./hooks/useDocumentsJuridicaLogic";
import { Skeleton } from "@mui/material";
import { MainRegisterException } from "./components/MainRegisterException";

export const DocumentsJurdicaContainer = () => {
  const {
    sectionsData,
    isFetchingListDocuments,
    company,
    clientCode,
    documentNumber,
    userCode,
    blobs,
    documentType
  } = useDocumentsJuridica();

  const {
    handleFilesUpload,
    handleFileDelete,
    getFilesByRequirementCode,
    onSubmit,
    modalException
  } = useDocumentsJuridicaLogic({
    sectionsData,
    company,
    clientCode,
    documentNumber,
    userCode,
    blobs,
    documentType
  });

  if (isFetchingListDocuments) {
    return (
      <main className="w-full space-y-8">
        <Skeleton variant="rectangular" height={400} />
        <ButtonActions onSubmit={onSubmit} />
      </main>
    );
  }

  return (
    <main className="w-full space-y-8">

      <MainRegisterException open={modalException.open} onClose={modalException.closeModal} />

      {sectionsData?.map((section) => (
        <section
          key={section.section}
          className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl p-8"
        >
          <h2 className="text-xl font-semibold mb-4">{section.section}</h2>
          {section.requirements.map((item) => (
            <DocumentItem
              key={item.requirementCode}
              title={item.title}
              description={item.description}
              requirementCode={item.requirementCode.toString()}
              typeFile={item.requirementKey}
              isOptional={item.isOptional}
              uploadedFiles={getFilesByRequirementCode(
                item.requirementCode.toString(),
              )}
              onFilesUpload={handleFilesUpload}
              onFileDelete={handleFileDelete}
            />
          ))}
        </section>
      ))}


      <ButtonActions onSubmit={onSubmit} />
    </main>
  );
};
