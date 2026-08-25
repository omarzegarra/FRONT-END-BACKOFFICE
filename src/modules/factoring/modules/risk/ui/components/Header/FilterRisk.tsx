import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { useFilterRisk } from "./useFilterRisk";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";

export const FilterRisk = () => {
  const { control, handleResetForm, handleSubmit, isValid, onSubmit } =
    useFilterRisk();

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form
        className="px-[15px] py-4 lg:px-[26px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4">
          <CustomInput
            control={control}
            label="RUC"
            name="ruc"
            width="100%"
            placeholder="Digitar RUC"
          />
          <CustomInput
            control={control}
            label="Razón Social"
            name="companyName"
            width="100%"
            placeholder="Digitar Razón Social"
          />
          <CustomDatePicker
            name="registrationDate"
            label="Fecha de Registro"
            control={control}
            width="100%"
          />
          <CustomSelectForms
            name="typeCustomer"
            label="Tipo de Cliente"
            options={[
              {
                label: "Natural",
                value: "natural",
              },
              {
                label: "Jurídico",
                value: "juridico",
              },
            ]}
            control={control}
            width="100%"
          />
          <CustomSelectForms
            name="company"
            label="Empresa"
            options={[
              {
                label: "SAB",
                value: "SAB",
              },
              {
                label: "SAF",
                value: "SAF",
              },
            ]}
            control={control}
            width="100%"
          />
          <CustomButton
            variant="primary"
            sizes="sm"
            type="submit"
            className="h-full"
            // disabled={company === "" || dateStart === "" || isPending}
          >
            <SearchIcon
              sx={{
                fontSize: "17px",
                color: "white",
              }}
            />
            Buscar
          </CustomButton>
          <CustomButton
            type="button"
            sizes="sm"
            variant="outline"
            className="h-full"
            onClick={handleResetForm}
          >
            Limpiar
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
