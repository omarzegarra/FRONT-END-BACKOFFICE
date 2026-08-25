import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { useFilterBoxDesaplicacionManagement } from "./useFilterBoxDesaplicacionManagement";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";

const ESTADO_PAGO_OPTIONS = [
  { value: "TODAS", label: "Todas" },
  { value: "CON_PAGO", label: "Con pago" },
  { value: "SIN_PAGO", label: "Sin pago" },
];

export const FilterBoxDesaplicacionManagement = () => {
  const { control, handleSubmit, isValid, handleClean } =
    useFilterBoxDesaplicacionManagement();

  return (
    <form
      onSubmit={handleSubmit}
      className="grid w-full grid-cols-1 gap-4 rounded-b-xl bg-white px-6 py-6 md:grid-cols-2 xl:grid-cols-4"
    >
      <CustomInput
        name="numeroFactura"
        label="Factura"
        control={control}
        width="100%"
        placeholder="Ej. 53646 o FAC-53646"
      />

      <CustomInput
        name="numeroOperacion"
        label="Operación"
        control={control}
        width="100%"
        placeholder="Ej. 00024347"
      />

      <CustomInput
        name="nombreCliente"
        label="Nombre cliente"
        control={control}
        width="100%"
        placeholder="Ej. Razón social"
      />

      <CustomInput
        name="libreria"
        label="Fideicomiso"
        control={control}
        width="100%"
        placeholder="Ej. corfid004 o 004"
      />

      <CustomSelectForms
        name="estadoPago"
        label="Estado pago"
        control={control}
        width="100%"
        options={ESTADO_PAGO_OPTIONS}
        disabledDefaultValue={false}
        // placeholder="Todas"
      />

      <div className="col-span-1 flex flex-col items-end gap-4 md:flex-row xl:col-span-4 xl:justify-end">
        <CustomButton
          className="h-12 w-full md:w-[150px]"
          variant="primary-icon"
          sizes="md"
          disabled={!isValid}
          type="submit"
        >
          <SearchIcon className="text-[17px] text-white" />
          <span className="block">Buscar</span>
        </CustomButton>

        <CustomButton
          className="h-12 w-full md:w-[150px]"
          variant="outline"
          sizes="md"
          type="button"
          onClick={handleClean}
        >
          Limpiar
        </CustomButton>
      </div>
    </form>
  );
};