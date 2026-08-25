"use client";
import { CardAccountType } from "./CardAccountType";
import { useSelectAccountType } from "../hooks/useSelectAccountType";
import { FooterCancelRegisterCustomer } from "@ui/Atoms/FooterCancelRegisterCustomer";
import { Skeleton } from "@mui/material";
import { CorilLinkageAccount } from "./CorilLinkageAccount";
import { FormProvider } from "react-hook-form";
import { LayoutCustomerRegistration } from "../../LayoutCustomerRegistration";
import { cn } from "@global/utils/mergeClasses";

interface Props {
  prevStep: VoidFunction;
}

export const SelectAccountType = ({ prevStep }: Props) => {
  const {
    handleSubmit,
    isValid,
    onSubmit,
    watchTypeOption,
    dataNaturalSocity,
    isFetchingNaturalSocity,
    formAccountType,
    watchTypeAccount
  } = useSelectAccountType();

  return (
    <>
      <LayoutCustomerRegistration
        subtitle="Bienvenido al registro de Clientes"
        title="Selecciona el tipo de cuenta que desea registrar"
        step={prevStep}
      >
        <FormProvider {...formAccountType}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="sm:max-w-[520px] mx-auto"
          >
            {isFetchingNaturalSocity ? (
              <div
                className="w-full h-[300px] sm:w-[520px] animate-pulse flex justify-between items-center gap-5 flex-col sm:flex-row"
              >
                <div className="w-full h-52 sm:flex-1 sm:h-full bg-gray-500"/> 
                <div className="w-full h-52 sm:flex-1 sm:h-full bg-gray-500"/>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap justify-between gap-4 sm:flex-nowrap md:gap-8">
                  <CardAccountType
                    watchTypeOption={watchTypeOption}
                    dataNaturalSocity={dataNaturalSocity}
                  />
                </div>

                <p
                  className={cn(
                    "text-blue-400 text-base font-medium text-center opacity-0 transition-all duration-300 ease-in-out mt-0 h-0 sm:max-w-[70%] sm:mx-auto",
                    {
                      "opacity-100 mt-6 h-auto": watchTypeAccount === "2",
                    }
                  )}
                >
                  Para efectos tributarios, la distribución se realizará según
                  los porcentajes registrados por los titulares de la cuenta.
                </p>

                <CorilLinkageAccount watchTypeOption={watchTypeAccount} />
              </>
            )}
            <FooterCancelRegisterCustomer
              isValid={isValid}
              className="mt-10 lg:mt-32"
            />
          </form>
        </FormProvider>
      </LayoutCustomerRegistration>
    </>
  );
};
