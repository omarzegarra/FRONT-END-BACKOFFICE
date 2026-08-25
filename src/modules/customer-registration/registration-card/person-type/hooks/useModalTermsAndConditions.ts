import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {
  TermsAndConditionsSchema,
  termsAndConditionsSchema,
} from "../schema/termsAndConditions.schema";
import { useRouter } from "next/navigation";
import { useTermsAndConditionsStore } from "../store/useTermsAndConditionsStore";
import { usePercentageParticipationStore } from "../../percentege-participation/store/usePercentageParticipation";
import { BASE_INTRANET } from "@global/constants/enums";

interface Props {
  onClose: () => void;
  typeAccount?: string;
  typePerson?: string;
}

export const useModalTermsAndConditions = ({
  onClose,
  typeAccount,
  typePerson,
}: Props) => {
  const initialValues = useTermsAndConditionsStore(
    (state) => state.initialValues
  );
  const setTermsAndConditions = useTermsAndConditionsStore(
    (state) => state.setInitialState
  );
  const setIsCompleted = useTermsAndConditionsStore(
    (state) => state.setIsCompleted
  );
  const resetPooledCustomers = usePercentageParticipationStore(
    (state) => state.reset
  );

  const {
    control,
    handleSubmit,
    formState: { isValid },
    watch,
  } = useForm<TermsAndConditionsSchema>({
    resolver: yupResolver(termsAndConditionsSchema),
    defaultValues: initialValues,
  });

  const router = useRouter();

  const onSubmit = (data: TermsAndConditionsSchema) => {
    setTermsAndConditions(data);
    setIsCompleted(true);

    if (typePerson === "1") {
      if (typeAccount === "1") {
        resetPooledCustomers();
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-titular/datos-generales/`
        );
      } else {
        router.push(
          `/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/tipo-persona/porcentaje-participacion/`
        );
      }
    } else {
      router.push(`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/registro-persona/datos-generales-juridica/`);
    }

    onClose();
  };

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    isValid,
  };
};
