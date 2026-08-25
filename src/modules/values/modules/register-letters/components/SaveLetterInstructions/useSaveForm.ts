import { useForm } from "react-hook-form";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { RegisterLetterInstructionSchema, registerLetterInstructionSchema } from "../../schemas/letter-instruction.schema";
import { registerLetterInstructionFormat } from "../../adapter/format-register-letter-instruction.adapter";
import { useMutation } from "@tanstack/react-query";
import { IRegisterLetterInstructionRequest } from "../../../../interfaces/request/register-letter-instruction.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useRouter } from "next/navigation";
import { useQueryParamsLetterStore } from "../../store/useQueryParamsLetter";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useCustomers } from "modules/values/hooks/useCustomers";
import { registerLetterInstruction } from "modules/values/services/letter.service";

export const useSaveForm = () => {

  const [messageNewLetter, setMessageNewLetter] = useState(false);
  const [seachCustomer, setSeachCustomer] = useState("");
  const user = useAuthStore((state) => state.user);
  const setCodes = useQueryParamsLetterStore((state) => state.setCodes);
  const router = useRouter();


  const { control, handleSubmit, formState: { errors, isValid }, watch } = useForm<RegisterLetterInstructionSchema>({
    mode: "all",
    defaultValues: {
      company: "",
      reference: "",
      customer: "",
      signedBy: "",
    },
    resolver: yupResolver(registerLetterInstructionSchema),
  });

  const company = watch("company");

  const { dataCompanyPermission, isFetchingCompanyPermission } = useCompanyPermission();

  const { dataCustomers, isFetchingCustomers } = useCustomers(company.toString(), seachCustomer);

  const handleCloseMessageNewLetter = () => {
    setMessageNewLetter(false);
  };

  const handleOpenMessageNewLetter = () => {
    if (!isValid) return;
    setMessageNewLetter(true);
  };

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["registerLetterInstruction"],
    mutationFn: (body: IRegisterLetterInstructionRequest) => registerLetterInstruction(body),
    onSuccess: (success) => {
      setCodes({ companyCode: +company, letterCode: success.data.codCarta });
      router.push('/intranet/agente-de-bolsa/mantenimiento-valores');
    }
  });

  const onSubmit = (data: RegisterLetterInstructionSchema) => {
    const body = registerLetterInstructionFormat(data);

    mutateAsync({
      ...body,
      usuario: user,
    });

    handleCloseMessageNewLetter();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    handleCloseMessageNewLetter,
    handleOpenMessageNewLetter,
    messageNewLetter,
    errorsForm: errors,
    isValidForm: !isValid || isPending,
    dataCompanyPermission,
    isFetchingCompanyPermission,
    dataCustomers,
    setSeachCustomer,
    isFetchingCustomers,
  };
};
