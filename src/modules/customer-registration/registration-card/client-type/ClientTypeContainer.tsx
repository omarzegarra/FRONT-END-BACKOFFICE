"use client";

import React, { useEffect } from "react";
import { LayoutCustomerRegistration } from "../LayoutCustomerRegistration";
import { ClientTypeController } from "./components/ClientTypeController";
import { CurrencyDollarIcon } from "@heroicons/react/24/outline";
import { AnalyticsIcon } from "@global/icons/AnalyticsIcon";
import { useForm } from "react-hook-form";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import {
  typeClientSchema,
  TypeClientSchema,
} from "./schema/client-type.schema";
import { useTypeClientStore } from "./store/useTypeClientStore";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { BASE_INTRANET } from "@global/constants/enums";
import { usePreloadClientType } from "./hooks/usePreloadClientType";

export const options = [
  {
    code: "1",
    description: "Fideicomisario",
    icon: <CurrencyDollarIcon width={30} />,
  },
  {
    code: "2",
    description: "Fideicomitente",
    icon: <AnalyticsIcon width={30} />,
  },
];

const ClientTypeContainer = () => {
  const initialValues = useTypeClientStore((state) => state.initialValues);
  const setCompleted = useTypeClientStore((state) => state.setIsCompleted);
  const setInitialValues = useTypeClientStore((state) => state.setInitialState);

  const { typeClient: preloadedTypeClient } = usePreloadClientType();

  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<TypeClientSchema>({
    defaultValues: initialValues,
    resolver: yupResolver(typeClientSchema),
  });

  useEffect(() => {
    if (!preloadedTypeClient) return;
    setValue("typeClient", preloadedTypeClient, { shouldValidate: true });
  }, [preloadedTypeClient, setValue]);

  const onCancel = () => {
    router.push(`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}`);
  };

  const onSubmit = (data: TypeClientSchema) => {
    setInitialValues({ typeClient: data.typeClient });
    router.push(
      `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-generales-juridica/`,
    );
    setCompleted(true);
  };

  return (
    <LayoutCustomerRegistration
      subtitle="Bienvenido al registro de Clientes"
      title="Seleccione el tipo de persona que desea registrar:"
    >
      <form className="flex gap-16 flex-col items-center w-full" onSubmit={handleSubmit(onSubmit)}>
        <ClientTypeController
          control={control}
          name="typeClient"
          options={options}
        />
        <div className="w-full flex flex-col md:flex-row items-center gap-4 justify-center">
          <CustomButton
            type="button"
            variant="outline"
            className="max-w-[250px] w-full text-lg"
            onClick={onCancel}
          >
            Cancelar
          </CustomButton>
          <CustomButton
            type="submit"
            variant="primary"
            disabled={!isValid}
            className="max-w-[250px] w-full text-lg"
          >
            Continuar
          </CustomButton>
        </div>
      </form>
    </LayoutCustomerRegistration>
  );
};

export default ClientTypeContainer;
