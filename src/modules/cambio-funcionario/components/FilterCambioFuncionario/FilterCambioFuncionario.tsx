import { useFilterCambioFuncionario } from "./useFilterCambioFuncionario";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";
import { Skeleton } from "@mui/material";

export const FilterCambioFuncionario = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    dataCompanies,
    isFetchingCompanies,
    watchCompany,
    onResetValues,
  } = useFilterCambioFuncionario();

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form
        className="px-[15px] py-4 lg:px-[26px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4">
          {!isFetchingCompanies ? (
            <CustomSelectForms
              name="company"
              label="Empresa"
              control={control}
              options={dataCompanies}
              width="100%"
            />
          ) : (
            <Skeleton variant="rectangular" className="!h-[50px] w-full" />
          )}
          <CustomInput
            name="codigoCliente"
            label="Código de Cliente"
            control={control}
            width="100%"
            placeholder="Digite el código"
            type="number"
          />
          <CustomInput
            name="nombres"
            label="Apellidos y Nombres"
            control={control}
            width="100%"
            placeholder="Digite apellidos y nombres"
          />
          <CustomInput
            name="nroDocumento"
            label="Número de Documento"
            control={control}
            width="100%"
            placeholder="Digite el número"
          />
          <CustomButton
            className="h-full"
            variant="primary"
            type="submit"
            sizes="sm"
            disabled={!watchCompany}
          >
            <SearchIcon sx={{ fontSize: "17px", color: "white" }} />
            Buscar
          </CustomButton>
          <CustomButton
            type="button"
            variant="outline"
            sizes="sm"
            onClick={onResetValues}
            className="!h-full"
          >
            Limpiar
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
