import Link from "next/link";
import { CustomButton } from "./CustomButton/CustomButton";
import { cn } from "@global/utils/mergeClasses";
import { BASE_INTRANET } from "@global/constants/enums";

interface Props {
  isValid: boolean;
  className?: string;
}

export const FooterCancelRegisterCustomer = ({ isValid, className }:Props) => {

  return (
    <div className={cn(className,"flex items-center flex-col gap-4")}>
      <CustomButton
        type="submit"
        disabled={!isValid}
        variant="edit"
        className="w-[257px]"
      >
        Continuar
      </CustomButton>

      <Link
        className="bg-transparent text-[#EF181B] text-lg font-medium rounded-[25px] py-1 px-[5px] underline"
        href={`/intranet/clientes/${BASE_INTRANET.CARD_MANAGEMENT}`}
      >
        Cancelar registro
      </Link>
    </div>
  );
};
