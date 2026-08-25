import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { Controller, useWatch } from "react-hook-form";
import { Typography } from "@mui/material";
import { useRelatedManagementModal } from "../hooks/useRelatedManagementModal";
import { CustomCheckboxController } from "@ui/Atoms/CustomCheckboxController/CustomCheckboxController";
import { AddSquareIcon, TrashIcon } from "@global/icons";

export const RelatedManagementModal = () => {
  const {
    control,
    related,
    isOpenModal,
    isValid,
    associationsRelatedList,
    chargesRelatedList,
    companiesRelatedList,
    countriesRelatedList,
    documentTypesRelatedList,
    personTypesRelatedList,
    isPersonTypeEditable,
    relatedTypesList,
    relationsRelatedList,
    watchStartDate,
    handleClose,
    handleSubmit,
    isFetchingDocumentReniec,
    isPendingDataSunatByRuc,
    currentRelated,
    errors,
    isPending,
    watchIsFinanced,
    currencyList,
    permisos,
    workingCompaniesList,
    watchFamilyLinkage,
    familyLinkageFields,
    appendFamilyLinkageRef,
    removeFamilyLinkageRef,
    loadingFamilyRefIndexes,
    watchDocType,
  } = useRelatedManagementModal();

  const familyLinkageRefsWatch = useWatch({ control, name: "familyLinkageRefs" }) || [];

  if (!isOpenModal) return null;

  return (
    <CustomModal open={isOpenModal} onClose={handleClose} width="900px">
      <div className="space-y-4 text-blue-400">
        <h3 className="text-xl font-semibold">
          {related && currentRelated ? "Editar vinculado" : "Nuevo vinculado"}
        </h3>

        {currentRelated && related?.rejectionReason && (
          <div className="border-l-4 border-red-400 bg-red-50 rounded-r-lg px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-red-400">
              Motivo de rechazo
            </span>
            <p className="text-sm text-red-500 mt-0.5">{related.rejectionReason}</p>
          </div>
        )}

        <form
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          onSubmit={handleSubmit}
        >
          <CustomSearchInput
            name="company"
            options={companiesRelatedList}
            control={control}
            width="100%"
            variant="secondary"
            label="Empresa"
            placeholder="Buscar empresa"
          />

          <CustomSearchInput
            name="typeVinculation"
            label="Tipo de Vinculación"
            options={relatedTypesList}
            control={control}
            width="100%"
            placeholder="Buscar tipo de vinculación"
            variant="secondary"
          />
          <div className="space-y-1">
            <CustomInput
              control={control}
              label="Subtipo Vinculación"
              name="linkageSubtype"
              width="100%"
              variant="secondary"
              placeholder="Subtipo Vinculación "
            />
            {errors.linkageSubtype && (
              <span className="text-xs text-red-500">{errors.linkageSubtype.message}</span>
            )}
          </div>
          <CustomSelectForms
            name="typeDocument"
            label="Tipo de documento"
            options={documentTypesRelatedList}
            control={control}
            width="100%"
            disabled={related && currentRelated ? true : false}
            variant="secondary"
          />

          <div className="space-y-1">
            <CustomSelectForms
              name="personType"
              label="Tipo de Persona"
              options={personTypesRelatedList}
              control={control}
              width="100%"
              disabled={!isPersonTypeEditable}
              variant="secondary"
            />
            {errors.personType && (
              <span className="text-xs text-red-500">{errors.personType.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <CustomInput
              control={control}
              label="Número de documento"
              name="documentNumber"
              width="100%"
              disabled={related && currentRelated ? true : false}
              variant="secondary"
              documentParent={watchDocType}
              placeholder="Digitar Numero de documento"
            />
            {errors.documentNumber && (
              <span className="text-xs text-red-500">{errors.documentNumber.message}</span>
            )}
          </div>

          <CustomInput
            control={control}
            label="Nombre/Razón social"
            name="socialReason"
            width="100%"
            variant="secondary"
            isLoading={isFetchingDocumentReniec || isPendingDataSunatByRuc}
            placeholder="Digitar Nombre/Razón social"
          />

          <CustomSearchInput
            name="country"
            label="País"
            options={countriesRelatedList}
            control={control}
            width="100%"
            variant="secondary"
            placeholder="Buscar país"
          />

          <CustomSearchInput
            name="relation"
            label="Relación"
            options={relationsRelatedList}
            control={control}
            width="100%"
            variant="secondary"
            placeholder="Buscar relación"
          />

          <CustomSearchInput
            name="charge"
            label="Cargo"
            options={chargesRelatedList}
            control={control}
            width="100%"
            variant="secondary"
            placeholder="Buscar cargo"
          />

          <div className="flex items-center">
            <CustomCheckboxController
              control={control}
              name="familyLinkage"
              label="Vinculación Origen"
            />
          </div>

          <div className="space-y-1">
            <CustomInput
              control={control}
              label="Criterio de Vinculación"
              name="linkageCriteria"
              width="100%"
              variant="secondary"
              placeholder="Criterio de Vinculación"
            />
            {errors.linkageCriteria && (
              <span className="text-xs text-red-500">{errors.linkageCriteria.message}</span>
            )}
          </div>

          {watchFamilyLinkage && (
            <div className="sm:col-span-3 space-y-2">
              <div className="max-h-[300px] overflow-y-auto space-y-3 pr-1">
                {familyLinkageFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-start border border-gray-200 rounded-lg p-2"
                  >
                    <CustomSelectForms
                      name={`familyLinkageRefs.${index}.documentType`}
                      label="Tipo Documento"
                      options={documentTypesRelatedList}
                      control={control}
                      width="100%"
                      variant="secondary"
                    />
                    <CustomInput
                      control={control}
                      label="Nro. Documento"
                      name={`familyLinkageRefs.${index}.documentNumber`}
                      width="100%"
                      variant="secondary"
                      documentParent={familyLinkageRefsWatch[index]?.documentType}
                      placeholder="Nro. Documento"
                    />
                    <CustomInput
                      control={control}
                      label="Nombre/Razón Social"
                      name={`familyLinkageRefs.${index}.name`}
                      width="100%"
                      variant="secondary"
                      isLoading={loadingFamilyRefIndexes.has(index)}
                      placeholder="Digitar Nombre/Razón social"
                    />
                    <button
                      type="button"
                      className="self-center mt-6"
                      onClick={() => removeFamilyLinkageRef(index)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="flex items-center gap-1 text-sm text-blue-500"
                onClick={() => appendFamilyLinkageRef({ documentType: "", documentNumber: "", name: "" })}
              >
                <AddSquareIcon /> Agregar vinculación origen
              </button>
            </div>
          )}

          <div>
            <Typography component="label" variant="secondaryLabel">
              ¿A qué empresa está vinculado?
            </Typography>
            <CustomMultipleSelect
              name="whatCompanyIsLinked"
              items={associationsRelatedList}
              control={control}
              height="h-[50px]"
              placeholder="Selecciona una o más empresas"
              hasSelectAll
            />
          </div>

          <CustomSearchInput
            name="workingCompany"
            label="Empresa donde labora"
            options={workingCompaniesList}
            control={control}
            width="100%"
            variant="secondary"
            placeholder="Buscar empresa donde labora"
          />

          <CustomInput
            control={control}
            label="% de participación (Opcional)"
            name="percentageParticipation"
            type="number"
            width="100%"
            hasValidation
            errorMessage={errors.percentageParticipation?.message}
            variant="secondary"
            placeholder="0%"
          />

          <CustomDatePicker
            control={control}
            name="startDate"
            width="100%"
            label="Fecha de inicio"
            floatingLabelText={false}
          />

          <CustomDatePicker
            control={control}
            name="endDate"
            width="100%"
            label="Fecha de fin de vínculo"
            minDate={watchStartDate}
            floatingLabelText={false}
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
            variant="secondary"
            disabled
          />


          <CustomCheckboxController
            control={control}
            name="isFinanced"
            label="Financiamiento"
          />
          <div className="space-y-1">
            <CustomSelectForms
              name="financingCurrency"
              label="Moneda"
              options={currencyList}
              control={control}
              width="100%"
              disabled={!watchIsFinanced}
              variant="secondary"
            />
            {errors.financingCurrency && (
              <span className="text-xs text-red-500">{errors.financingCurrency.message}</span>
            )}
          </div>
          <div className="space-y-1">
            <CustomInput
              control={control}
              label="Importe financiamiento"
              name="financingAmount"
              type="number"
              width="100%"
              hasValidation
              variant="secondary"
              placeholder="0.00"
              disabled={!watchIsFinanced}
            />
            {errors.financingAmount && (
              <span className="text-xs text-red-500">{errors.financingAmount.message}</span>
            )}</div>
          <div className="sm:col-span-3 grid-cols-1 grid sm:grid-cols-2 gap-4">
            <CustomButton
              disabled={isPending}
              onClick={handleClose}
              variant="outline"
              type="button"
            >
              {permisos.puedeEditar ? "Cancelar" : "Cerrar"}
            </CustomButton>
            {permisos.puedeEditar && (
              <CustomButton type="submit" disabled={!isValid || isPending}>
                {related && currentRelated ? "Guardar Cambios" : "Crear"}
              </CustomButton>
            )}
          </div>
        </form>
      </div>
    </CustomModal>
  );
};
