import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { IValuesCustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { useMassiveValueMutation } from "modules/values/modules/operations/hooks/useMassiveValueMutation";
import {
  massiveValueSchema,
  MassiveValueSchema,
} from "modules/values/modules/operations/schema/massiveValue.schema";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { LetterInstructionMapper } from "modules/values/interfaces/response/register-letter-instruction.interface";
import { getLetterInstruction } from "modules/values/services/letter.service";
import { formatLetterInstructionAdapter } from "modules/values/modules/register-letters/adapter/format-letter-instruction.adapter";

export const useHeadMassiveApproval = (
  companyCode: string,
  letterCode: string
) => {
  const [letterData, setLetterData] = useState<LetterInstructionMapper | null>(
    null
  );

  const { selectRow, resetSelectRow } = useRowSelect();

  const setLoader = useLoaderStore((state) => state.setLoader);
  const userName = useAuthStore((state) => state.user);

  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["get-letter-by-id", companyCode, letterCode],
    mutationFn: async () => {
      setLoader(true);
      return getLetterInstruction({
        codEmpresa: +companyCode,
        codCarta: +letterCode,
      });
    },
    onSuccess: (data) => {
      const response = formatLetterInstructionAdapter(data.data);
      setLetterData(response);
    },
    onError: (errror) => {
      toast.error(errror.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<MassiveValueSchema>({
    defaultValues: {
      conformity: "",
      comment: "",
    },
    resolver: yupResolver(massiveValueSchema),
    mode: "onChange",
  });

  const handleReset = () => {
    reset({
      conformity: "",
      comment: "",
    });
  };

  const { onMassiveValueMutation, isPendingMassiveValue } =
    useMassiveValueMutation("data-values-massive");

  const onSubmit = async (data: MassiveValueSchema) => {
    await onMassiveValueMutation({
      codEmpresa: +companyCode,
      codCarta: +letterCode,
      codValores: selectRow.map((row: IValuesCustodyLetter) => row.valueCode),
      flagConf: +data.conformity,
      txtConf: data.comment,
      usuario: userName,
    }).then(() => {
      resetSelectRow();
      handleReset();
    });
  };

  const onReturn = () => {
    router.push("intranet/agente-de-bolsa/mantenimiento-valores-operacionales/")
  }

  useEffect(() => {
    mutateAsync();
  }, []);

  return {
    letterData,
    isPending,
    onSubmit,
    control,
    isValid,
    handleSubmit,
    isPendingMassiveValue,
    selectRow,
    onReturn
  };
};
