import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { WrapperChildSteps } from "modules/customer-registration/registration-card/juridical-person/components/WrapperChildSteps";
import { useFormContext } from "react-hook-form";
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";

export const ContactData = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<GeneralDataJuridical>();

  return (
    <WrapperChildSteps title="Datos de contacto (Opcional)">
      <CustomInput
        name="paternalSurname"
        label="Apellido paterno"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="Digite apellido paterno"
        isUpperCase
        errorMessage={errors.paternalSurname?.message}
        errorMessageVariant="stacked"
      />

      <CustomInput
        name="maternalSurname"
        label="Apellido materno"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="Digite apellido materno"
        isUpperCase
        errorMessage={errors.maternalSurname?.message}
      />

      <CustomInput
        name="names"
        label="Nombres"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="Digite nombres"
        isUpperCase
        errorMessage={errors.names?.message}
        errorMessageVariant="stacked"
      />

      <CustomInput
        name="email"
        label="Correo electrónico"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="Digite correo electrónico"
        errorMessageVariant="stacked"
        errorMessage={errors.email?.message}
      />

      <CustomPhoneInput
        name="phoneNumberPersonal"
        label="Número de celular"
        control={control}
        hasValidation
        errorMessageVariant="stacked"
        errorMessage={errors.phoneNumberPersonal?.message}
      />
    </WrapperChildSteps>
  );
};
