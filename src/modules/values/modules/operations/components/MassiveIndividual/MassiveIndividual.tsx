import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useMassiveIndividual } from "./useMassiveIndividual";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import {
  ICustodyLetter,
  IValuesCustodyLetter,
} from "modules/values/interfaces/response/custody-letter.interface";
import { IModalPropsComponent } from "@global/interface/modals.interface";

interface MassiveIndividualProps extends IModalPropsComponent {
  letter: ICustodyLetter;
  value: IValuesCustodyLetter;
}

export const MassiveIndividual = ({
  onClose,
  open,
  letter,
  value,
}: MassiveIndividualProps) => {
  const { control, handleSubmit, onSubmit, isValid, isPendingMassiveValue } =
    useMassiveIndividual();

  return (
    <CustomModal onClose={onClose} open={open} className="!p-10">
      <h3 className="text-blue-400 text-center text-xl font-medium pt-10">
        Conformidad
      </h3>
      <form
        onSubmit={handleSubmit((data) => onSubmit(data, letter, value))}
        className="mt-5"
      >
        <div className="grid grid-cols-1 gap-y-5">
          <CustomSelectForms
            control={control}
            name="conformity"
            label="Conformidad"
            options={[
              { label: "Aprobar", value: "3" },
              { label: "Denegar", value: "2" },
            ]}
            width="100%"
          />
          <CustomTextarea
            name="comment"
            control={control}
            placeholder="Comentario"
          />
        </div>
        <CustomButton
          type="submit"
          variant="primary"
          className="w-full mt-5 h-[47px] lg:h-[47px]"
          disabled={!isValid || isPendingMassiveValue}
        >
          Registrar
        </CustomButton>
      </form>
    </CustomModal>
  );
};
