"use client";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { RegistrationFormLayout } from "../components/RegistrationFormLayout";
import { GeneralDataSection } from "../components/GeneralDataSection";
import { CommissionDataSection } from "../components/CommissionDataSection";
import { ScheduleConfigContainer } from "../components/schedule-config/container/ScheduleConfigContainer";
import { yupResolver } from "@hookform/resolvers/yup";
import { createRegistrationSchema } from "modules/gestion-emisiones/schema/registration.schema";
import { NumberSerieSection } from "../components/NumberSerieSection";
import { crearHuellaCronogramaCoril } from "modules/gestion-emisiones/utils/cronogramaCorilEdicion.utils";

interface RegistrationContainerProps {
  onCancel: () => void;
  onNext: (data: any) => void;
  initialData?: any;
  codsubg?: string;
  isEdit?: boolean;
  isPatrimonioLoading?: boolean;
  nemonico?: string;
}

const BASE_DEFAULTS = {
  tipoMoneda: "",
  emisor: "",
  tipoInstrumento: "",
  cantidadValores: "" as any,
  valorNominal: "" as any,
  totalEmision: "" as any,
  tipoTasa: "",
  porcentajeTasa: "" as any,
  fechaEmision: null,
  precioColocacion: "" as any,
  nuevaSerieEmisor: 1,
  serieEmisor: "",
  usaComisionAdministrativa: true,
  tipoMonedaComision: "",
  comisionAdministracion: "" as any,
  sistemaAmortizacion: "",
  tipoFechaPago: "",
  periodicidadPago: "",
  cantidadPeriodos: "" as any,
  periodoInicioInteres: 1,
  diaFijo: "",
  cronogramaCoril: null,
  cronogramaCorilArchivoNombre: "",
  cronogramaCorilHuella: "",
};

export const RegistrationContainer = ({
  onCancel,
  onNext,
  initialData,
  codsubg,
  isEdit,
  isPatrimonioLoading,
  nemonico,
}: RegistrationContainerProps) => {
  const formValues = useMemo(() => {
    if (initialData) {
      return initialData;
    }
    return {
      ...BASE_DEFAULTS,
      emisor: codsubg ? `P${codsubg}` : "",
    };
  }, [initialData, codsubg]);

  const methods = useForm({
    resolver: yupResolver(createRegistrationSchema(isEdit)),
    defaultValues: formValues,
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const {
    control,
    handleSubmit,
    reset,
    trigger,
    formState: { isValid, isValidating },
  } = methods;

  const valoresActuales = methods.watch();
  const huellaActual = crearHuellaCronogramaCoril(valoresActuales);
  const requiereNuevaPlantilla = Boolean(
    isEdit &&
    initialData &&
    valoresActuales.sistemaAmortizacion === "coril" &&
    huellaActual !== crearHuellaCronogramaCoril(initialData) &&
    valoresActuales.cronogramaCorilHuella !== huellaActual,
  );

  useEffect(() => {
    if (initialData) {
      reset(initialData);
      void trigger();
    }
  }, [initialData, reset, trigger]);
  const onSubmit = (data: any) => {
    onNext(data);
  };
  const emisorNombreInicial = initialData?.emisorNombre;

  return (
    <FormProvider {...methods}>
      <RegistrationFormLayout
        control={control}
        onSubmit={handleSubmit(onSubmit)}
        onCancel={onCancel}
        isSubmitDisabled={
          !isValid ||
          isValidating ||
          Boolean(isPatrimonioLoading) ||
          requiereNuevaPlantilla
        }
      >
        <GeneralDataSection
          control={control}
          codsubg={codsubg}
          isEdit={isEdit}
        />
        <NumberSerieSection control={control} />
        <CommissionDataSection control={control} />
        <ScheduleConfigContainer
          control={control}
          isEdit={isEdit}
          nemonico={nemonico}
          initialData={initialData}
        />
      </RegistrationFormLayout>
    </FormProvider>
  );
};
