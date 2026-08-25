import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { Controller, useForm } from "react-hook-form";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGeneralDataJuridicalStore } from "../../general-data-juridical/store/useGeneralDataJuridicalStore";
import { getShareholderModuleLabels } from "modules/customer-registration/utils/getShareholderLabels";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (type: string) => void;
}

export const ModalShareholderType = ({ onClose, onConfirm, open }: Props) => {
  const company = useCompanyStore((state) => state.company);
  const accountType = useGeneralDataJuridicalStore(
    (state) => state.initialValues.accountType,
  );
  const shareholderLabels = getShareholderModuleLabels(company, accountType);
  const { control, handleSubmit, reset, watch } = useForm({
    defaultValues: {
      shareholderType: "",
    },
  });

  const handleConfirm = (data: { shareholderType: string }) => {
    onConfirm(data.shareholderType);
    reset();
    onClose();
  };

  const selectedType = watch("shareholderType");

  if (!open) {
    return null;
  }

  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="space-y-4 flex flex-col items-center w-full">
        <h2 className="text-xl text-blue-400 font-medium">
          {shareholderLabels.addModalTitle}
        </h2>
        <p className="text-center text-blue-400">
          {shareholderLabels.addModalDescription}
        </p>

        <form
          onSubmit={handleSubmit(handleConfirm)}
          className="space-y-4 w-full"
        >
          <Controller
            name="shareholderType"
            control={control}
            render={({ field }) => (
              <RadioGroup
                {...field}
                name="shareholderType"
                row
                className="gap-2 justify-center items-center px-4"
              >
                <FormControlLabel
                  value="natural"
                  control={<Radio />}
                  label={shareholderLabels.modalNaturalOption}
                  className={`text-blue-300 flex-1 p-2 border border-blue-300 rounded-lg ${selectedType === "natural" ? "bg-blue-100" : ""}`}
                />

                <FormControlLabel
                  value="juridico"
                  control={<Radio />}
                  label={shareholderLabels.modalJuridicalOption}
                  className={`text-blue-300 flex-1 p-2 border border-blue-300 rounded-lg ${selectedType === "juridico" ? "bg-blue-100" : ""}`}
                />
              </RadioGroup>
            )}
          />
          <CustomButton type="submit" className="w-full">
            Guardar
          </CustomButton>
        </form>
      </div>
    </CustomModal>
  );
};
