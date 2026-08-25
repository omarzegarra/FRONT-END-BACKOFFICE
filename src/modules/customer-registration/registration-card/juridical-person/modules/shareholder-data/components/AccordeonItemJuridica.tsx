import { PencilEditIcon, ProfileCircleIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { FormProvider } from "react-hook-form";
import { useAccordionItemJuridical } from "../hooks/useAccordionItemJuridical";
import { GeneralDataJuridical } from "./GeneralDataJuridical";
import { CustomDeleteModal } from "modules/customer-registration/registration-card/juridical-person/components/CustomDeleteModal";
import { getLabelDocumentType } from "modules/customer-registration/registration-card/juridical-person/utils/getDocumentLabel";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGeneralDataJuridicalStore } from "../../general-data-juridical/store/useGeneralDataJuridicalStore";
import { getShareholderModuleLabels } from "modules/customer-registration/utils/getShareholderLabels";

export function AccordeonItemJuridical({
  item,
  index,
  onSave,
  onDelete,
  onCancelNew,
  onStartEdit,
  onCancelEdit,
  percentageParticipation,
  hasEditingItem,
}) {
  const company = useCompanyStore((state) => state.company);
  const accountType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.accountType,
  );
  const shareholderLabels = getShareholderModuleLabels(company, accountType);
  const {
    isOpen,
    form,
    handleSubmit,
    handleDelete,
    handleCancel,
    data,
    status,
    id,
    isValid,
    newItemType,
    deleteModalShareholder,
  } = useAccordionItemJuridical({
    item,
    onSave,
    onDelete,
    onCancelNew,
    onCancelEdit,
    percentageParticipation,
  });

  return (
    <div
      className={`w-full rounded-lg bg-white border ${
        isOpen ? "border-blue-200" : "border-transparent"
      }`}
    >
      <CustomDeleteModal
        title={shareholderLabels.deleteJuridicalTitle}
        description={shareholderLabels.deleteDescription}
        onConfirm={handleDelete}
        open={deleteModalShareholder.open}
        onClose={deleteModalShareholder.closeModal}
      />

      <div className="flex items-center justify-between gap-3 p-3.5 px-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <ProfileCircleIcon />
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="text-blue-400 text-sm font-medium">
              {shareholderLabels.juridicalItemTitle} {index + 1}
            </span>
            {(status === "saved" || status === "editing") && data ? (
              <span className="text-sm text-zinc-400">
                {data.businessName} | {getLabelDocumentType(data.documentType)}:{" "}
                {data.documentNumber} | Participacion: {data.percentageCapital}%
              </span>
            ) : (
              <span className="text-xs text-[#9ca3a] italic">
                Completando datos...
              </span>
            )}
          </div>
        </div>

        {status === "saved" && (
          <button
            onClick={() => onStartEdit(id, newItemType)}
            disabled={hasEditingItem}
          >
            <PencilEditIcon />
          </button>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows 0.25s ease",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <FormProvider {...form}>
            <form
              className="space-y-4 border-t-2 border-[#f3f4f6] pt-5 pb-4 px-4"
              onSubmit={handleSubmit}
            >
              <div className="space-y-4">
                <GeneralDataJuridical />
              </div>

              <div className="sm:col-span-2 grid-cols-1 grid sm:grid-cols-2 gap-4 max-w-sm w-full mx-auto">
                <CustomButton
                  onClick={
                    status === "editing"
                      ? deleteModalShareholder.openModal
                      : handleCancel
                  }
                  variant="outline"
                  sizes="sm"
                  type="button"
                >
                  {status === "editing"
                    ? shareholderLabels.deleteButton
                    : "Cancelar"}
                </CustomButton>
                <CustomButton type="submit" disabled={!isValid} sizes="sm">
                  {status === "editing" ? "Guardar cambios" : "Guardar"}
                </CustomButton>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
}
