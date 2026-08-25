import { UseFormReturn } from "react-hook-form";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CircularProgress, Skeleton } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { SearchIcon } from "@global/icons";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { SearchPrecedentSchema } from "../../schema/search-precedent.schema";

interface IndependentSearchProps {
  formProps: UseFormReturn<SearchPrecedentSchema>;
  onSubmit: (data: SearchPrecedentSchema) => void;
  isPendingSearchPrecedent: boolean;
  dataDocuments: ISelectOptionGlobal[];
  isPendingDocuments?: boolean;
  isPendingReniec?: boolean;
}

export const IndependentSearch = ({
  formProps,
  onSubmit,
  isPendingSearchPrecedent,
  dataDocuments,
  isPendingDocuments,
  isPendingReniec,
}: IndependentSearchProps) => {
  return (
    <div className="bg-[#C9DDFF] mt-20 pt-4 pb-4 pl-[39px] pr-[22px] rounded-lg">
      <h3 className="text-base font-medium text-blue-400">
        Búsqueda independiente
      </h3>
      <form
        onSubmit={formProps.handleSubmit(onSubmit)}
        className="flex flex-col gap-4 mt-3 lg:flex-row lg:items-center lg:flex-wrap"
      >
        <div className="w-full pb-[15px] lg:w-[261px]">
          {isPendingDocuments ? (
            <Skeleton />
          ) : (
            <CustomSelectForms
              control={formProps.control}
              name="documentType"
              options={dataDocuments}
              label="Tipo de Documento"
              width="100%"
            />
          )}
        </div>
        {formProps.watch("documentType") === "0" && (
          <div className="w-full lg:w-[261px]">
            <CustomInput
              control={formProps.control}
              name="nameOtherDocument"
              label="Especificar tipo Documento"
              placeholder="Nombre"
              width="100%"
              hasValidation
              errorMessage={
                formProps.formState.errors?.nameOtherDocument?.message
              }
              backgroundColor="white"
              isUpperCase
            />
          </div>
        )}
        <div className="w-full lg:w-[261px]">
          <CustomInput
            control={formProps.control}
            disabled={!formProps.watch("documentType")}
            name="documentNumber"
            label="Número Documento"
            placeholder="Número Documento"
            type="number"
            width="100%"
            hasValidation
            errorMessage={formProps.formState.errors?.documentNumber?.message}
            backgroundColor="white"
          />
        </div>
        {formProps.watch("documentType") === "3" && (
          <div className="w-full pb-[15px] lg:w-[261px]">
            <CustomDatePicker
              control={formProps.control}
              name="birthDate"
              label="Fecha de Nacimiento"
              width="100%"
            />
          </div>
        )}
        <div className="w-full relative lg:w-[261px]">
          {isPendingReniec && (
            <div className="absolute top-[50%] translate-y-[-50%] right-4 z-10">
              <CircularProgress size="20px" />
            </div>
          )}
          <CustomInput
            control={formProps.control}
            name="name"
            label="Nombres y Apellidos"
            placeholder="Nombres y Apellidos"
            type="text"
            isUpperCase
            width="100%"
            backgroundColor="white"
            disabled={isPendingReniec}
            hasValidation
            errorMessage={formProps.formState.errors?.name?.message}
          />
        </div>
        <button
          type="submit"
          className="w-full h-full lg:w-[136px] lg:h-[40px] rounded-[10px] bg-[#74C947] py-2.5 px-5 text-white font-medium text-sm lg:translate-y-[-15%] disabled:opacity-50 flex items-center justify-center gap-2"
          disabled={isPendingSearchPrecedent || !formProps.formState.isValid}
        >
          <SearchIcon />
          Buscar
        </button>
      </form>
    </div>
  );
};
