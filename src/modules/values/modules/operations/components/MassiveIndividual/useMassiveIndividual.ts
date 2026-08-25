import { useForm } from "react-hook-form";
import {
  massiveValueSchema,
  MassiveValueSchema,
} from "../../schema/massiveValue.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMassiveValueMutation } from "../../hooks/useMassiveValueMutation";
import { formatMassiveIndividualAdapter } from "../../adapter/body-massive-individual.adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import {
  ICustodyLetter,
  IValuesCustodyLetter,
} from "modules/values/interfaces/response/custody-letter.interface";

export const useMassiveIndividual = () => {
  const userName = useAuthStore((state) => state.user);

  const {
    control,
    handleSubmit,
    formState: { isValid },
    getValues,
  } = useForm<MassiveValueSchema>({
    defaultValues: {
      conformity: "",
      comment: "",
    },
    resolver: yupResolver(massiveValueSchema),
    mode: "onChange",
  });

  const { onMassiveValueMutation, isPendingMassiveValue } =
  useMassiveValueMutation();

  const onSubmit = (
    data: MassiveValueSchema,
    letter: ICustodyLetter,
    value: IValuesCustodyLetter
  ) => {
    const body = formatMassiveIndividualAdapter(userName, data, letter, value);

    onMassiveValueMutation(body);
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    isValid,
    isPendingMassiveValue,
  };
};
