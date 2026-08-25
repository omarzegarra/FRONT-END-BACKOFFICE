import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";

import { IValuesCustodyLetter, SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { updateIsinNumberSchema, UpdateIsinNumberSchema } from "modules/values/modules/custody/schemas/value.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { updateIsinNumber } from "../../../services/value.service";
import { IBodyIsinRequest } from "../../../interfaces/request/body-value-letter.interface";
import { formatUpdateIsinNumberRequest } from "../../../adapter/update-isin-number-request.adapter";
import { ITableInvestment } from "modules/values/interfaces/table-investment-interface";

interface Props {
  currentValue: IValuesCustodyLetter;
  codes: SelectedCodes;
  nextStep: () => void;
}

export const useEditTableInvestment = ({ currentValue, codes, nextStep }: Props) => {
  const { control, handleSubmit, formState: { errors }, watch } = useForm<UpdateIsinNumberSchema>({
    defaultValues: {
      mnemonic: currentValue.memotechnical ?? '',
      newIsin: currentValue.isinValue ?? '',
    },
    resolver: yupResolver(updateIsinNumberSchema),
    mode: "onChange",
  });

  const newIsin = watch('newIsin');

  const { mutateAsync } = useMutation({
    mutationFn: (body: IBodyIsinRequest) => updateIsinNumber(body)
  });

  const onSubmit = async (data: ITableInvestment) => {
    const body = formatUpdateIsinNumberRequest({
      ...data,
      ...codes,
      valueCode: currentValue.valueCode
    });

    await mutateAsync(body);

    nextStep();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    isDisabled: newIsin === currentValue.isinValue
  };
};
