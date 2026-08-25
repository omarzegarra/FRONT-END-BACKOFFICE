"use client";
import Link from "next/link";
import { CompanyTypesContainer } from "./CompanyTypesContainer";
import { useCompanyType } from "./hooks/useCompanyType";
import { Skeleton } from "@mui/material";
import { LayoutCustomerRegistration } from "../LayoutCustomerRegistration";
import { BASE_INTRANET } from "@global/constants/enums";

export const CompanyTypesLayout = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    isValid,
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
  } = useCompanyType();

  return (
    <LayoutCustomerRegistration
      subtitle="Bienvenido al registro de Clientes"
      title="Seleccione la empresa donde hará el registro Cliente:"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        {isFetchingCustomerCompanies ? (
          <Skeleton variant="rectangular" className="w-full !h-72" />
        ) : (
          <CompanyTypesContainer
            control={control}
            name="company"
            dataCustomerCompanies={dataCustomerCompanies}
            classNameContainer="xl:grid-cols-3 xl:max-w-[800px]"
          />
        )}
        <div className="flex flex-col justify-center items-center mt-32 gap-4">
          <button
            className="w-[257px] bg-[#14205B] disabled:bg-[#14205B]/50 text-white text-lg font-medium py-3 rounded-lg"
            type="submit"
            disabled={!isValid}
          >
            Continuar
          </button>
          <Link
            className="bg-transparent text-[#EF181B] text-lg font-medium rounded-[25px] py-1 px-[5px] underline"
            href={`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}`}
          >
            Cancelar registro
          </Link>
        </div>
      </form>
    </LayoutCustomerRegistration>
  );
};
