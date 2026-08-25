"use client";
import { IDENTITY_DOCUMENT_MAX_FILE_SIZE } from "@global/constants/validation";
import { ImageUpload } from "../holder-data/components/ImageUpload";
import { useIdentityDocument } from "./useIdentityDocument";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { FormProvider } from "react-hook-form";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

export const IdentityDocument = () => {
  const {
    setBackFile,
    setFrontFile,
    handleSubmit,
    isValid,
    setValue,
    watchBack,
    watchFront,
    onSubmit,
    formDocument,
    openLegibilidadModal,
    camposNoLegibles,
    onConfirmarLegibilidad,
    onCancelarLegibilidad,
    bloquearContinuarPorVisibilidad,
  } = useIdentityDocument();

  return (
    <FormProvider {...formDocument}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h3 className="text-blue-400 font-medium text-lg text-center mt-10">
          Foto del documento de identidad
        </h3>
        <p className="text-blue-400 font-normal text-sm mt-2 text-center">
          Como recomendación la foto debe ser legible y el peso recomendable de
          imagen debe ser menos a 5 mb.
        </p>
        <div className="flex gap-6 flex-col lg:flex-row max-w-[722px] mx-auto mt-8">
          <ImageUpload
            maxSizeInBytes={IDENTITY_DOCUMENT_MAX_FILE_SIZE}
            name="front"
            label="Agregar vista frontal"
            setValue={setValue}
            valueUrl={watchFront}
            setFile={setFrontFile}
          />
          <ImageUpload
            maxSizeInBytes={IDENTITY_DOCUMENT_MAX_FILE_SIZE}
            name="back"
            label="Agregar vista adversa"
            setValue={setValue}
            valueUrl={watchBack}
            setFile={setBackFile}
          />
        </div>
        <ButtonActions
          containerClassName="mt-[60px]"
          disabled={!isValid}
          type="submit"
        />
      </form>

      <CustomModalConfirmation
        open={openLegibilidadModal}
        onClose={onCancelarLegibilidad}
        onConfirm={onConfirmarLegibilidad}
        title="Campos no legibles"
        content={
          <div className="text-left">
            <p className="mb-2">
              No se pudieron leer los siguientes campos del DNI:
            </p>
            <ul className="list-disc list-inside space-y-1">
              {camposNoLegibles.map((campo) => (
                <li key={campo}>{campo}</li>
              ))}
            </ul>
          </div>
        }
        question={
          bloquearContinuarPorVisibilidad
            ? "Vuelve a subir un documento donde estos campos sean legibles."
            : "¿Aún así desea continuar con el registro?"
        }
        labelPrimary="Continuar"
        labelSecundary="Cancelar"
        hidePrimary={bloquearContinuarPorVisibilidad}
      />
    </FormProvider>
  );
};
