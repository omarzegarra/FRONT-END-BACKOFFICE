import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalTransaction } from "./useModalTransaction";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { FormProvider } from "react-hook-form";
import { ObligationForm } from "./ObligationForm";
import { CreditForm } from "./CreditForm";

interface ModalTransactionProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ModalTransaction = ({
  isOpen,
  onClose,
}: ModalTransactionProps) => {
  const {
    formMethods,
    handleSubmit,
    fieldsObligation,
    removeObligation,
    addObligation,
    addCredit,
    fieldsCredit,
    removeCredit,
    transaction,
    isFetchingProductList,
    productList,
    currenciesList,
    isFetchingCurrencies,
    isFetchingTransaction,
    dataDebe,
    isFetchingDebe,
    dataHaber,
    isFetchingHaber,
    dataMovements,
    isFetchingMovements
  } = useModalTransaction(onClose);

  return (
    <CustomModal
      className="!p-8 lg:max-h-none"
      width="1000px" 
      onClose={onClose}
      open={isOpen}
    >
      <h3 className="modal-title">
        {transaction ? "Editar" : "Registro nuevo"}
      </h3>
      <FormProvider {...formMethods}>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-6"
        >
          {isFetchingTransaction  ? (
            Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse w-full h-14 bg-gray-200 rounded-md"
              />
            ))
          ) : (
            <>
              <CustomSelectForms
                control={formMethods.control}
                name="highOrLow"
                label="¿Alta o baja?"
                options={dataMovements}
                width="100%"
                variant="secondary"
                isLoading={isFetchingMovements}
              />
              <CustomSelectForms
                control={formMethods.control}
                name="codeProperty"
                label="Código del bien"
                options={productList}
                width="100%"
                variant="secondary"
                isLoading={isFetchingProductList}
              />
              <CustomSelectForms
                control={formMethods.control}
                name="currency"
                label="Tipo de moneda"
                options={currenciesList}
                width="100%"
                variant="secondary"
                isLoading={isFetchingCurrencies}
              />
              <CustomSelectForms
                control={formMethods.control}
                name="propertyType"
                label="¿Bien o servicio?"
                options={[
                  { value: "BIEN", label: "BIEN" },
                  { value: "SERVICIO", label: "SERVICIO" },
                ]}
                width="100%"
                variant="secondary"
              />
              <CustomInput
                control={formMethods.control}
                name="accountingAccount"
                label="Cuenta contable"
                placeholder="Digite cuenta contable"
                width="100%"
                variant="secondary"
                disabled={true}
              />
              <div className="grid md:grid-cols-2 lg:col-span-2">
                <div className="w-full">
                  <div className="text-center bg-skyblue-800 text-blue-300 font-medium text-sm px-2 py-3 relative">
                    Debe
                    <button
                      type="button"
                      className="text-white bg-blue-200 rounded-[10px] w-8 h-8 flex items-center justify-center absolute top-1/2 right-2 transform -translate-y-1/2"
                      onClick={addObligation}
                    >
                      +
                    </button>
                  </div>
                  <div className="space-y-4 mt-4 w-full">
                    {fieldsObligation.map((field, index) => {
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-x-2 px-2 w-full"
                        >
                          <ObligationForm
                            index={index}
                            removeObligation={removeObligation}
                            debeCategories={dataDebe}
                            isFetchingAccounts={isFetchingDebe}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="w-full mt-4 md:mt-0">
                  <div className="text-center bg-skyblue-800 text-blue-300 font-medium text-sm px-2 py-3 relative">
                    Haber
                    <button
                      type="button"
                      className="text-white bg-blue-200 rounded-[10px] w-8 h-8 flex items-center justify-center absolute top-1/2 right-2 transform -translate-y-1/2"
                      onClick={addCredit}
                    >
                      +
                    </button>
                  </div>
                  <div className="space-y-4 mt-4 w-full">
                    {fieldsCredit.map((field, index) => {
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-x-2 px-2 w-full"
                        >
                          <CreditForm
                            index={index}
                            removeCredit={removeCredit}
                            haberCategories={dataHaber}
                            isFetchingAccounts={isFetchingHaber}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-col lg:flex-row gap-4 lg:col-span-2">
                <CustomButton
                  type="button"
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </CustomButton>
                <CustomButton
                  disabled={!formMethods.formState.isValid}
                  type="submit"
                  variant="primary"
                  className="flex-1"
                >
                  {transaction ? "Guardar" : "Registrar"}
                </CustomButton>
              </div>
            </>
          )}
        </form>
        {/* <DebugPanel /> */}
      </FormProvider>
    </CustomModal>
  );
};
