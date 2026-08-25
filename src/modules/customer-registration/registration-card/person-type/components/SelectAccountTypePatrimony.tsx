import { CardsPatrimony } from "./CardsPatrimony";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ACCOUNT_TYPE_PATRIMONY_OPTIONS } from "../constants/accountType";
import { FooterCancelRegisterCustomer } from "@ui/Atoms/FooterCancelRegisterCustomer";
import { useSelectAccountTypePatrimony } from "../hooks/useSelectAccountTypePatrimony";
import { LayoutCustomerRegistration } from "../../LayoutCustomerRegistration";

interface Props {
  prevStep: VoidFunction;
}

export const SelectAccountTypePatrimony = ({ prevStep }:Props) => {
  const { control, handleSubmit, isValid } = useSelectAccountTypePatrimony();

  return (
    <LayoutCustomerRegistration
      subtitle="Bienvenido al registro de Clientes"
      title="Selecciona el tipo de cliente al que desea registrar"
      step={prevStep}
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-8">
          <CardsPatrimony control={control} />
        </div>
        <div className="w-[281px] mx-auto mt-9">
          <CustomSelectForms
            control={control}
            name="typeOption"
            label="Forma de Negociación que te interesa:"
            variant="secondary"
            options={ACCOUNT_TYPE_PATRIMONY_OPTIONS}
            width="100%"
          />
        </div>

        <FooterCancelRegisterCustomer
          isValid={isValid}
          className="mt-10 lg:mt-32"
        />
      </form>
    </LayoutCustomerRegistration>
  );
};
