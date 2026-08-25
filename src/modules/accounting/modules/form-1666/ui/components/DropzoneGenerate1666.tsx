import { FormProvider } from "react-hook-form";
import { useDropzoneGenerate1666 } from "../../hooks/useDropzoneGenerate1666";
import { BoxDropzoneController } from "@ui/BoxDropzoneController/BoxDropzoneController";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";

export const DropzoneGenerate1666 = () => {
  const { control, handleSubmit, isValid, formDropzoneGenerate1666 } =
    useDropzoneGenerate1666();

  return (
    <FormProvider {...formDropzoneGenerate1666}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        <CustomDatePicker
                name="year"
                control={control}
                width="100%"
                view={"year"}
                label="Seleccione el año:"
                floatingLabelText={false}
                labelClassName="label-blue-dark"
              />
              
              <CustomDatePicker
                name="month"
                control={control}
                width="100%"
                view={"month"}
                label="Seleccione el mes:"
                floatingLabelText={false}
              />
        <BoxDropzoneController name="file" accept="xlsx" variant="primary" />
        <CustomButton type="submit" disabled={!isValid} variant="primary">
          Generar
        </CustomButton>
      </form>
    </FormProvider>
  );
};
