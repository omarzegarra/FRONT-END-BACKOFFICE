import {
  PencilEditIcon,
  ProfileCircleIcon,
} from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { FormProvider } from "react-hook-form";
import { ProxyDataForm } from "./ProxyDataForm";
import { PepDataForm } from "./PepDataForm";
import { useAccordionItem } from "../hooks/useAccordeonItem";
import { PowerDataForm } from "./PowerDataForm";
import { CustomDeleteModal } from "modules/customer-registration/registration-card/juridical-person/components/CustomDeleteModal";
import { getLabelDocumentType } from "modules/customer-registration/registration-card/juridical-person/utils/getDocumentLabel";

export function AccordeonItem({
  items,
  item,
  index,
  onSave,
  onDelete,
  onCancelNew,
  onStartEdit,
}) {
   const {
    isOpen,
    form,
    handleCancel,
    data,
    status,
    id,
    isValid,
    handleSubmit,
    deleteModalProxy,
    handleDelete,
  } = useAccordionItem({
    item,
    onSave,
    onDelete,
    onCancelNew,
    items
  });

  return (
    <div
      className={`w-full rounded-lg bg-white border ${isOpen ? "border-blue-200" : "border-transparent"}`}
    >
      <CustomDeleteModal 
      title="Eliminar apoderado"
      description="¿Estás seguro de que deseas eliminar este apoderado? Esta acción no se puede deshacer."
        open={deleteModalProxy.open}
        onClose={deleteModalProxy.closeModal}
        onConfirm={handleDelete}
      /> 

      <div className="flex items-center justify-between gap-3 p-3.5 px-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <ProfileCircleIcon />
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="text-blue-400 text-sm font-medium">
              Apoderado {index + 1}
            </span>
            {(status === "saved" || status === "editing") && data ? (
              <span className="text-sm text-zinc-400">
                {data.names} | {getLabelDocumentType(data.documentType)}:{" "}
                {data.documentNumber}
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
            onClick={() => onStartEdit(id)}
            disabled={status === "editing"}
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
                <ProxyDataForm />
                <PepDataForm/>
                <PowerDataForm/>
              </div>

              <div className="sm:col-span-2 grid-cols-1 grid sm:grid-cols-2 gap-4 max-w-sm w-full mx-auto">
                <CustomButton
                  onClick={handleCancel}
                  variant="outline"
                  sizes="sm"
                  type="button"
                >
                  {status === "editing" ? "Eliminar Apoderado" : "Cancelar"}
                </CustomButton>
                <CustomButton
                  type="submit"
                  sizes="sm"
                >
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
