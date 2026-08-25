import { yupResolver } from "@hookform/resolvers/yup";
import { selectCatalogFormatDataSAF } from "modules/customer-registration/adapter/customer-registration.adapter";
import { ACCOUNT_TYPES_SAF } from "modules/customer-registration/consts/mocks";
import { useForm } from "react-hook-form";
import {
  TypeProductSchema,
  typeProductSchema,
} from "../schema/typeProduct.schema";
import { useTypeProductStore } from "../store/useTypeProductStore";
import { useRouter } from "next/navigation";
import { BASE_INTRANET } from "@global/constants/enums";
import { useInitialFormReset } from "../../natural-person/hooks/useInitialFormReset";

export const useSelectProductType = () => {
  const router = useRouter();

  const initialValues = useTypeProductStore((state) => state.initialValues);
  const setProductType = useTypeProductStore((state) => state.setInitialState);
  const setIsCompleted = useTypeProductStore((state) => state.setIsCompleted);
  const isCompleted = useTypeProductStore((state) => state.isCompleted);

  const {
    control,
    formState: { isValid },
    handleSubmit,
    reset,
  } = useForm<TypeProductSchema>({
    defaultValues: initialValues,
    resolver: yupResolver(typeProductSchema),
    mode: "onChange",
  });

  const onSubmit = (data: TypeProductSchema) => {
    setProductType(data);
    setIsCompleted(true);

    router.push(
      `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona/`
    );
  };

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  return {
    control,
    isValid,
    handleSubmit: handleSubmit(onSubmit),
    dataPersonSAF: selectCatalogFormatDataSAF(ACCOUNT_TYPES_SAF),
  };
};
