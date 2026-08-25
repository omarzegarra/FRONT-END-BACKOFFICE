"use client";

import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { SearchIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useCompaniesRelatedList } from "../hooks/useCompaniesRelatedList";

interface FormValues {
  empresa: string;
  nombre: string;
  nroDocumento: string;
}

interface Props {
  onBuscar: (empresaId: string, nombre: string, nroDocumento: string) => void;
  onLimpiar: () => void;
}

export const ConsultaVinculadosFilters = ({ onBuscar, onLimpiar }: Props) => {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: { empresa: "", nombre: "", nroDocumento: "" },
  });
  const { companiesRelatedList = [] } = useCompaniesRelatedList();

  const onSubmit = (values: FormValues) => {
    if (!values.nombre.trim() && !values.nroDocumento.trim()) {
      toast.error("Ingrese Nombre/Razón social o Nro. Documento para buscar");
      return;
    }
    onBuscar(values.empresa, values.nombre.trim(), values.nroDocumento.trim());
  };

  const handleReset = () => {
    reset({ empresa: "", nombre: "", nroDocumento: "" });
    onLimpiar();
  };

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form className="px-[15px] py-4 lg:px-[26px]" onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-[15px] font-semibold mb-4">Filtros de búsqueda</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[10px] gap-y-4 lg:gap-x-5">
          <CustomSearchInput
            name="empresa"
            options={companiesRelatedList}
            control={control}
            width="100%"
            label="Empresa"
            placeholder="Buscar empresa"
          />

          <CustomInput
            control={control}
            label="Nombre/Razón social"
            name="nombre"
            width="100%"
            placeholder="Digitar Nombre/Razón social"
          />

          <CustomInput
            control={control}
            label="Nro. Documento"
            name="nroDocumento"
            width="100%"
            placeholder="Digitar Nro. Documento"
          />
        </div>

        <div className="flex items-center gap-3 pt-4">
          <CustomButton variant="primary" sizes="sm" type="submit">
            <SearchIcon sx={{ fontSize: "17px", color: "white" }} />
            Buscar
          </CustomButton>

          <CustomButton type="button" sizes="sm" variant="outline" onClick={handleReset}>
            Limpiar filtros
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
