import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useGetSignatureType } from "modules/asambleas-saf/modules/clientes/hooks/useGetSignatureType";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useFormContext } from "react-hook-form";
import { ProxyDataForm } from "../schemas/proxy.schema";

export const PowerDataForm = () => {
  const { control, formState: { errors } } = useFormContext<ProxyDataForm>();
  const { countriesData } = useLocationData({});

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-medium">Datos de poder</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <CustomSelectForms
          control={control}
          name="firmType"
          options={[
            {
              label: "Individual",
              value: "I",
            },
            {
              label: "Mancomunada",
              value: "M",
            },
          ]}
          width="100%"
          variant="secondary"
          label="Tipo de firma"
          hasErrorMessage
          errorMessageVariant="stacked"
          errorMessage={errors.firmType?.message}
        />

        <CustomDatePicker
          name="inscriptionDatePower"
          width="100%"
          control={control}
          label="Fecha de inscripción del poder"
          floatingLabelText={false}
          hasValidation
          errorMessage={errors.inscriptionDatePower?.message}
          errorMessageVariant="stacked"
        />

        <CustomInput
          name="registrationNumber"
          label="Número de partida registral"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          errorMessage={errors.registrationNumber?.message}
          errorMessageVariant="stacked"
          placeholder="Digite el número de partida registra"
        />

        <CustomSearchInput
          control={control}
          name="inscriptionCountryPower"
          options={countriesData}
          width="100%"
          variant="secondary"
          label="País de inscripción del poder"
          placeholder="Buscar país de inscripción del poder"
          hasErrorMessage
          infoMessage={errors.inscriptionCountryPower?.message}
          errorMessageVariant="stacked"
        />
      </div>
    </div>
  );
};
