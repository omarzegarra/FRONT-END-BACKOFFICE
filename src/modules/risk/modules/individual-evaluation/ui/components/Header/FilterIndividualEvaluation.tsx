import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { useFilterIndividualEvaluation } from "./useFilterIndividualEvaluation";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInputOptionSelector } from "@ui/Atoms/BooleanOptionSelector/CustomInputOptionSelector";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { SearchIcon } from "@global/icons";
import { FilterIndividualEvaluationSchema } from "../../../schema/filter-individual-evaluation.schema";

interface FilterIndividualEvaluationProps {
  onSubmit: (data: FilterIndividualEvaluationSchema) => void;
}

export const FilterIndividualEvaluation = ({ onSubmit }:FilterIndividualEvaluationProps) => {
  const { control, handleResetForm, handleSubmit, isValid } =
    useFilterIndividualEvaluation();

  return (
    <div className="bg-white rounded-[10px] w-full">
      <form
        className="px-[15px] py-4 lg:px-[26px] flex flex-col gap-4 lg:flex-row lg:gap-5 lg:items-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-1 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-3 lg:w-2/3">
          <CustomInput
            control={control}
            label="RUC"
            name="ruc"
            width="100%"
            placeholder="Digitar RUC"
            type="number"
            height="50px"
          />
          <CustomDatePicker
            name="date"
            label="Fecha"
            control={control}
            width="100%"
            height="50px"
          />
          <CustomInputOptionSelector
            control={control}
            name="requiredCoril"
            label="¿Es obligado Coril? "
            className="w-full text-xs space-y-2 text-black"
          />
        </div>
        <div className="lg:w-1/3 flex flex-col gap-4 lg:flex-row lg:items-end">
          <CustomButton
            variant="primary"
            sizes="sm"
            type="submit"
            className="h-10 flex-1"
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
            className="h-10 flex-1"
            onClick={handleResetForm}
          >
            Limpiar
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
