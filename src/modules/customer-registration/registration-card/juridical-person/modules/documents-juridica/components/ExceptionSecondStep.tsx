"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { EmpresaFile, RegisterExceptionData, registerExceptionSchema } from "../schema";
import { FormProvider, useForm } from "react-hook-form";
import { useGetExceptionTypes } from "../hooks/useGetExceptionTypes";
import { useGetDocumentosExcepcion } from "../hooks/useGetDocumentosExcepcion";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomMultiSelect } from "@ui/Atoms/CustomMultiSelect/CustomMultiSelect";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { CompanyExceptionFileUpload } from "./CompanyExceptionFileUpload";
import { useGetEmpresasRegistroCliente } from "../hooks/useGetEmpresasRegistroCliente";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";

interface RegisterExceptionModalProps {
  nextStep: () => void;
  onClose: () => void;
  setExceptionData: (data: RegisterExceptionData) => void;
}

type FormData = {
  exceptionType: string;
  documents?: string[];
  reason?: string;
};

export const RegisterExceptionStep = ({
  nextStep,
  onClose,
  setExceptionData,
}: RegisterExceptionModalProps) => {
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const companyCode = useCompanyStore((state) => state.company);

  const { empresas, isLoading } = useGetEmpresasRegistroCliente(companyCode, clientCode);
  const { data: exceptionTypes } = useGetExceptionTypes();

  const [companyFiles, setCompanyFiles] = useState<Record<string, File | null>>({});

  const form = useForm<FormData>({
    mode: "all",
    resolver: yupResolver(registerExceptionSchema) as any,
    defaultValues: {
      exceptionType: "",
      documents: [],
      reason: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const exceptionFiles: EmpresaFile[] = empresas.map((empresa) => ({
      codigoEmpresa: String(empresa.codigoEmpresa),
      nombreEmpresa: empresa.nombreEmpresa,
      file: companyFiles[String(empresa.codigoEmpresa)] ?? null,
    }));

    setExceptionData({ ...data, exceptionFiles });
    nextStep();
  };

  const handleFileChange = (codigoEmpresa: string, file: File | null) => {
    setCompanyFiles((prev) => ({ ...prev, [codigoEmpresa]: file }));
  };

  const exceptionType = form.watch("exceptionType");


  const { documentosExcepcion } = useGetDocumentosExcepcion(
    companyCode,
    clientCode,
    exceptionType === "3",
  );

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col mt-6 space-y-2"
      >
        <h3 className="font-medium px-2 sm:px-6 text-lg md:text-2xl text-[#14205B]">
          Registrar excepción
        </h3>
        <div className="space-y-4 p-2 sm:p-6 rounded-lg w-full">
          <CustomSelectForms
            name="exceptionType"
            control={form.control}
            variant="secondary"
            label="Tipo de excepción"
            options={exceptionTypes}
            width="100%"
          />

          {exceptionType === "3" && (
            <CustomMultiSelect
              name="documents"
              control={form.control}
              label="Documentos"
              options={documentosExcepcion}
              width="100%"
              placeholder="Seleccione uno o más documentos"
            />
          )}

          {exceptionType && (
            <CustomTextarea
              name="reason"
              control={form.control}
              placeholder="Ingrese el motivo de la excepción"
              label={exceptionType === "2" ? "Motivo (requerido)" : "Motivo (opcional)"}
              classNameContainer="min-h-auto space-y-2"
              classNameTextarea="text-sm bg-white"
            />
          )}

          {isLoading ? (
            <p className="text-sm text-gray-400">Cargando empresas...</p>
          ) : (
            empresas.length > 0 && (
              <div className="space-y-4">
                <label className="block text-sm sm:text-base font-medium text-[#14205B]">
                  Ajustar conformidad de correo
                </label>
                {empresas.map((empresa) => (
                  <CompanyExceptionFileUpload
                    key={empresa.codigoEmpresa}
                    nombreEmpresa={empresa.nombreEmpresa}
                    file={companyFiles[String(empresa.codigoEmpresa)] ?? null}
                    onChange={(file) =>
                      handleFileChange(String(empresa.codigoEmpresa), file)
                    }
                  />
                ))}
              </div>
            )
          )}
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-8`}>
          <CustomButton variant="outline" onClick={onClose}>
            Cancelar
          </CustomButton>
          <CustomButton type="submit" disabled={!form.formState.isValid}>Continuar</CustomButton>
        </div>
      </form>
    </FormProvider>
  );
};
