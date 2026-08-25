import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "../CustomButton/CustomButton";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  labelPrimary?: string;
}

export const CustomModalSuccess = ({
  open,
  onClose,
  title,
  description,
  children,
  labelPrimary = "Aceptar",
}: Props) => {
  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="flex flex-col items-center justify-center gap-4 mt-[24px] px-4 text-center text-green-600 w-full">

        {/* Ícono SUCCESS */}
        <CheckAproveIcon className="size-20 text-green-400" />

        {/* Título */}
        <h3 className="text-2xl sm:text-3xl font-bold">
          {title}
        </h3>

        {/* Descripción opcional */}
        {description && (
          <p className="text-sm sm:text-base text-gray-600">
            {description}
          </p>
        )}

        {/* Contenido dinámico (summary, tablas, etc) */}
        {children && (
          <div className="w-full mt-2">
            {children}
          </div>
        )}

        {/* Acción */}
        <div className="mt-6 w-full flex justify-center">
          <CustomButton 
            onClick={onClose}
            className="px-10 py-3 text-base sm:text-lg min-w-[270px]"
          >
            {labelPrimary}
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};