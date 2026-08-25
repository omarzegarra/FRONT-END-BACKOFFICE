import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { Control, FieldErrors } from "react-hook-form";
import { BankDataSchemaJuridical } from "../../schema/bank-data.schema";

interface IModalPropsComponent {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  control?: Control<BankDataSchemaJuridical>;
  errors?: FieldErrors<BankDataSchemaJuridical>;
  currenciesData?: ISelectOptionGlobal[];
  financialEntitiesData?: ISelectOptionGlobal[];
  typeAccountData?: ISelectOptionGlobal[];
}

export const BankingDataModal = ({
  onSubmit,
  onClose,
  open,
  control,
  currenciesData,
  financialEntitiesData,
  typeAccountData,
}: IModalPropsComponent) => {
    if (!open) return null;
  return (
    <CustomModal onClose={onClose} open={open}>
      <form className="space-y-4">
        <h2 className="text-xl text-blue-400 font-medium">
          Agregar cuenta bancaria
        </h2>

        <div className="space-y-2">
          <CustomInput
            control={control}
            name="cci"
            label="CCI"
            width="100%"
            variant="secondary"
            placeholder="Digite CCI"
          />
          <span className="text-sm text-zinc-400 block">
            Ingresa el CCI de 20 dígitos.
          </span>
        </div>

        <div className="space-y-2">
          <CustomInput
            control={control}
            name="name"
            label="Nombre del titular"
            width="100%"
            variant="secondary"
            disabled
            placeholder="Se completa automaticamente"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
            <CustomSelectForms
              control={control}
              name="financialEntity"
              label="Banco"
              width="100%"
              disabled
              variant="secondary"
              options={financialEntitiesData}
            />

            <CustomSelectForms
              control={control}
              name="money"
              label="Moneda"
              width="100%"
              variant="secondary"
              options={currenciesData}
              disabled
            />

            <CustomInput
              control={control}
              name="numberAccount"
              label="Número de cuenta"
              width="100%"
              variant="secondary"
              placeholder="Se completa automaticamente"
              disabled
            />

            <CustomSelectForms
              control={control}
              name="typeAcount"
              label="Tipo de cuenta"
              width="100%"
              variant="secondary"
              options={typeAccountData}
            />
          </div>
        </div>

        <div className="grid-cols-1 grid sm:grid-cols-2 gap-4 w-full">
          <CustomButton variant="outline" type="button" onClick={onClose}>
            Cancelar
          </CustomButton>
          <CustomButton type="button" onClick={onSubmit}>Guardar cuenta</CustomButton>
        </div>
      </form>
    </CustomModal>
  );
};
