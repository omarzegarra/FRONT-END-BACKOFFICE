import { ArrowLeftIcon } from "@mui/x-date-pickers";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <CustomButton
      variant="outline"
      sizes="sm"
      type="button"
      className="h-full"
      onClick={handleBack}
    >
      <ArrowLeftIcon className="text-base" />
      Volver
    </CustomButton>
  );
}
