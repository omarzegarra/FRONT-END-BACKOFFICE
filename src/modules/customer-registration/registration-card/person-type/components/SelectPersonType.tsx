"use client";
import { CardPersonType } from "./CardPersonType";
import { useSelectPersonType } from "../hooks/useSelectPersonType";
import { FooterCancelRegisterCustomer } from "@ui/Atoms/FooterCancelRegisterCustomer";
import { Skeleton } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { CorilLinkageAccount } from "./CorilLinkageAccount";
import { LayoutCustomerRegistration } from "../../LayoutCustomerRegistration";
import { BASE_INTRANET, CompanyType } from "@global/constants/enums";
interface Props {
  nextStep?: () => void;
}

export const SelectPersonType = ({ nextStep }: Props) => {
  const {
    control,
    handleSubmit,
    onSubmit,
    isValid,
    dataPersonType,
    isFetchingPersonType,
    formSelectPersonType,
    watchTypePerson,
    company,
  } = useSelectPersonType();

  return (
    <>
      <LayoutCustomerRegistration
        subtitle="Bienvenido al registro de Clientes"
        title="Selecciona el tipo de cliente al que desea registrar"
        path={`${
          company === CompanyType.SAF
            ? `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-producto`
            : `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-empresa`
        }`}
      >
        <FormProvider {...formSelectPersonType}>
          <form onSubmit={handleSubmit((data) => onSubmit(data, nextStep))}>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {isFetchingPersonType ? (
                <Skeleton
                  variant="rectangular"
                  className="w-full"
                  height={300}
                />
              ) : (
                <CardPersonType
                  name="typePerson"
                  personType={dataPersonType}
                  control={control}
                  type="person"
                />
              )}
            </div>

            {watchTypePerson === "2" && (
              <CorilLinkageAccount
                watchTypeOption={watchTypePerson}
                variant="secondary"
              />
            )}

            <FooterCancelRegisterCustomer
              className="mt-10 lg:mt-32"
              isValid={isValid}
            />
          </form>
        </FormProvider>
      </LayoutCustomerRegistration>
    </>
  );
};
