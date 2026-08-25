import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useTransaction } from "../../provider/TransactionProvider";

export const HeaderTransaction = () => {

  const { openModalTransaction, setTransaction } = useTransaction();

  const handleOpenModal = () => {
    setTransaction(null);
    openModalTransaction();
  }

  return (
    // <>
      <div className="bg-white rounded-[10px] w-full flex justify-end px-[15px] py-4 lg:px-[26px]">
        <CustomButton
          variant="primary"
          sizes="sm"
          type="button"
          className="h-full"
          onClick={handleOpenModal}
        >
          + Registro nuevo
        </CustomButton>
      </div>
    // </>
  );
};
