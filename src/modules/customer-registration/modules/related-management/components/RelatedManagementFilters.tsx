"use client";

import { useState } from "react";
import { ReciveSquareIcon, SearchIcon } from "@global/icons";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { RelatedManagementModalMasive } from "./RelatedManagementModalMasive";
import { RelatedManagementExportModal } from "./RelatedManagementExportModal";
import { useRelatedManagementFilters } from "../hooks/useRelatedManagementFilters";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";

export const RelatedManagementFilters = () => {
  const {
    control,
    handleSubmit,
    modalExport,
    modalMasive,
    companiesRelatedList,
    relatedTypesList,
    relationsRelatedList,
    chargesRelatedList,
    onReset,
    handleUpload,
    isPending,
    stepsModalMassive,
    uploadMassiveData,
    handleDownloadTemplate,
    permisos,
  } = useRelatedManagementFilters();

  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="bg-white rounded-[10px] w-full">
      <RelatedManagementModalMasive
        open={modalMasive.open}
        onClose={modalMasive.closeModal}
        handleUpload={handleUpload}
        isPending={isPending}
        uploadMassiveData={uploadMassiveData}
        steps={stepsModalMassive.step}
        resetStep={stepsModalMassive.resetStep}
        handleDownloadTemplate={handleDownloadTemplate}
      />

      <RelatedManagementExportModal
        isOpen={modalExport.open}
        onClose={modalExport.closeModal}
      />

      <form className="px-[15px] py-4 lg:px-[26px]" onSubmit={handleSubmit}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold">Filtros de búsqueda</h2>
          <div className="flex gap-2">
            {permisos.puedeEditar && (
              <CustomButton
                type="button"
                sizes="sm"
                variant="outline"
                className="inline-flex gap-1"
                onClick={modalMasive.openModal}
              >
                <ReciveSquareIcon
                  sx={{
                    fontSize: "20px",
                    color: "blue.200",
                  }}
                />
                Importar
              </CustomButton>
            )}

            {permisos.puedeEditar && (
              <CustomButton
                type="button"
                sizes="sm"
                variant="outline"
                className="inline-flex gap-1"
                onClick={modalExport.openModal}
              >
                <DownloadIcon className="text-base" fill="#1164E7" /> Exportar
              </CustomButton>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4">
          <CustomSearchInput
            name="company"
            options={companiesRelatedList}
            control={control}
            width="100%"
            label="Empresa"
            placeholder="Buscar empresa"
          />

          <CustomInput
            control={control}
            label="Nombre/Razón social"
            name="socialReason"
            width="100%"
            placeholder="Digitar Nombre/Razón social"
          />

          <CustomInput
            control={control}
            label="Nro. Documento"
            name="documentNumber"
            width="100%"
            placeholder="Digitar Nro. Documento"
          />

          <CustomSelectForms
            name="state"
            label="Estado"
            options={[
              {
                label: "Activo",
                value: "A",
              },
              {
                label: "Inactivo",
                value: "I",
              },
            ]}
            control={control}
            width="100%"
          />
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 select-none"
          >
            <span
              className={`text-xs transition-transform ${
                showAdvanced ? "rotate-180" : ""
              }`}
            >
              ▾
            </span>
            Filtros avanzados
          </button>

          {showAdvanced && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 mt-3">
              <CustomSelectForms
                name="typeVinculation"
                label="Tipo de Vinculación"
                options={relatedTypesList}
                control={control}
                width="100%"
              />

              <CustomSearchInput
                name="relationship"
                label="Relación"
                options={relationsRelatedList}
                control={control}
                width="100%"
                placeholder="Buscar relación"
              />

              <CustomSearchInput
                name="charge"
                label="Cargo"
                options={chargesRelatedList}
                control={control}
                width="100%"
                placeholder="Buscar cargo"
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pt-4">
          <CustomButton
            variant="primary"
            sizes="sm"
            type="submit"
          >
            <SearchIcon
              sx={{
                fontSize: "17px",
                color: "white",
              }}
            />
            Buscar
          </CustomButton>

          <CustomButton
            type="button"
            sizes="sm"
            variant="outline"
            onClick={onReset}
          >
            Limpiar filtros
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
