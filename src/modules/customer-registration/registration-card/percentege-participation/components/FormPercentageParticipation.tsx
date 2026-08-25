import { ProfileUserOutlineIcon } from "@global/icons";
import { useFormPercentageParticipation } from "../hooks/useFormPercentageParticipation";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { QUANTITY_OPTIONS } from "../constants";
import { BoxPooledCustomers } from "./BoxPooledCustomers";
import { FooterCancelRegisterCustomer } from "@ui/Atoms/FooterCancelRegisterCustomer";

export const FormPercentageParticipation = () => {
  const {
    onSubmit,
    fields,
    dataDocumentTypes,
    isFetchingDocumentTypes,
    customersParticipants,
    formPooledCustomers,
    onDocumentReniec,
  } = useFormPercentageParticipation();

  return (
    <form
      onSubmit={formPooledCustomers.handleSubmit(onSubmit)}
      className="flex flex-col justify-center items-center"
    >
      <ProfileUserOutlineIcon />
      <h4 className="font-medium text-blue-400 text-lg mt-5">
        Porcentaje de Participación
      </h4>
      <div className="mt-5">
        <div className="lg:w-[262px] lg:mx-auto">
          <CustomSelectForms
            control={formPooledCustomers.control}
            name="quantity"
            options={QUANTITY_OPTIONS}
            width="100%"
            variant="secondary"
            label="¿Cuántos Clientes Mancomunados son?"
          />
        </div>
        {formPooledCustomers.watch("quantity") && (
          <div className="flex flex-col gap-5 mt-10 items-center justify-center lg:max-w-[962px] lg:mx-auto">
            {fields.map((customer, index) => (
              <BoxPooledCustomers
                key={customer.id}
                index={index}
                control={formPooledCustomers.control}
                errors={formPooledCustomers.formState.errors}
                dataDocumentTypes={dataDocumentTypes}
                isFetchingDocumentTypes={isFetchingDocumentTypes}
                watch={formPooledCustomers.watch}
                onDocumentReniec={onDocumentReniec}
                setValue={formPooledCustomers.setValue}
              />
            ))}
          </div>
        )}
        <div className="flex flex-col gap-5 mt-10 rounded-[10px] max-w-[618px] mx-auto bg-[#F1FAFF] py-10 px-7 lg:flex-row">
          <span className="font-normal text-blue-400 text-sm">
            Designar al cliente principal de la cuenta{" "}
          </span>
          <CustomSelectForms
            control={formPooledCustomers.control}
            name="customer"
            options={customersParticipants}
            width="282px"
            variant="secondary"
            label=""
          />
        </div>
        <FooterCancelRegisterCustomer isValid={formPooledCustomers.formState.isValid} className="lg:mt-32" />
      </div>
    </form>
  );
};
