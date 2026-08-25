import { LogoutVectorIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useRouter } from "next/navigation";
import { useSteps } from "../hooks/useSteps";
import { BASE_INTRANET } from "@global/constants/enums";
import { IModalPropsComponent } from "@global/interface/modals.interface";


export const SaveModal = ({ onClose, open }: IModalPropsComponent) => {
  const router = useRouter();
  const { resetAllInitialStores } = useSteps();

  const handleLogout = () => {
    onClose();
    router.push(`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}/`);
    resetAllInitialStores();
  };

  return (
    <CustomModal onClose={onClose} open={open}>
      <div className="flex flex-col items-center justify-center p-5 sm:p-10">
        <LogoutVectorIcon />
        <h3 className="text-blue-400 text-lg font-medium mt-6 text-center sm:w-[60%]">
          ¿Estás seguro que deseas salir del registro?
        </h3>
        <p className="text-sm font-normal text-[#30353A] my-6 text-center sm:w-[60%]">Puedes completar el registro de nuevo en cualquier momento.</p>
        <div className="flex flex-col items-center gap-6 w-full">
          <button
            className="w-full bg-blue-400 rounded-[10px] text-white py-4 px-4 text-lg font-medium sm:w-[250px] hover:bg-blue-300 transition-all duration-200"
            type="button"
            onClick={onClose}
          >
            Por ahora no
          </button>
          <button
            className="underline text-blue-400"
            type="button"
            onClick={handleLogout}
          >
            Salir del registro
          </button>
        </div>
      </div>
    </CustomModal>
  );
};
