import { useForm } from "react-hook-form";
import {
  modalOfficerSchema,
  ModalOfficerSchema,
} from "../schema/modal-officer.schema";
import { yupResolver } from "@hookform/resolvers/yup";

export const useModalOfficer = () => {
  const { control, handleSubmit, formState: { isValid } } = useForm<ModalOfficerSchema>({
    mode: "onChange",
    defaultValues: {
      officer: "",
    },
    resolver: yupResolver(modalOfficerSchema),
  });

  const onSubmit = (data: ModalOfficerSchema) => {
    // Handle form submission logic here
    console.log("Submitted data:", data);
  }

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    isValid,
  };
};
