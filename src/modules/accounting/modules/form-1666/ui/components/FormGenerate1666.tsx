import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useFormGenerate1666 } from "../../hooks/useFormGenerate1666";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

export const FormGenerate1666 = () => {
  const { control, handleSubmit, isValid } = useFormGenerate1666();

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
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

      <CustomButton
        type="submit"
        disabled={!isValid}
        variant="primary"
        className="w-full !mt-8"
      >
        Generar
      </CustomButton>
    </form>
  );
};
