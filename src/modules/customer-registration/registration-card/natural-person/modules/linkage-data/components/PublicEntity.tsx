import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { Control, FieldErrors } from "react-hook-form";

interface Props {
  control: Control<LinkageDataSchema>;
  errors: FieldErrors<LinkageDataSchema>;
}

export const PublicEntity = ({ control, errors }: Props) => {
  return (
    <div className="w-full rounded-lg border border-[#CBCCCC]">
      <h5 className="text-center font-medium text-[13px] text-blue-400 py-4 bg-[#F7F7F7]">
        Función Pública desempañada en los últimos 5 años:
      </h5>
      <div className="grid grid-cols-1 mx-auto justify-center items-center pt-4 pb-6 lg:max-w-[650px] lg:grid-cols-2 gap-14">
        <CustomInput
          name="publicEntity"
          label="Entidad Pública"
          control={control}
          isUpperCase
          variant="secondary"
          hasValidation
          width="100%"
          errorMessage={errors?.publicEntity?.message}
        />

        <CustomInput
          name="publicEntityPosition"
          label="Cargo en la Entidad pública"
          control={control}
          isUpperCase
          variant="secondary"
          hasValidation
          errorMessage={errors?.publicEntityPosition?.message}
          width="100%"
        />
      </div>
    </div>
  );
};
