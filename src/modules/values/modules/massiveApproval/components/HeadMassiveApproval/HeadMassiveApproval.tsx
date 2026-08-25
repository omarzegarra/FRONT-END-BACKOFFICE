"use client";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { useHeadMassiveApproval } from "./useHeadMassiveApproval";
import { Skeleton } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ReturnPathButton } from "@ui/Atoms/ReturnPathButton";
import { BackArrow } from "@global/icons";

interface HeadMassiveApprovalProps {
  companyCode: string;
  letterCode: string;
}

export const HeadMassiveApproval = ({
  companyCode,
  letterCode,
}: HeadMassiveApprovalProps) => {
  const {
    letterData,
    isPending,
    control,
    handleSubmit,
    isValid,
    onSubmit,
    isPendingMassiveValue,
    selectRow,
    onReturn
  } = useHeadMassiveApproval(companyCode, letterCode);

  return (
    <div className="relative px-5 py-[35px] bg-white rounded-b-[10px] flex flex-col gap-y-12 lg:justify-between lg:flex-row lg:px-[62px]">
      <ReturnPathButton
        icon={<BackArrow className="text-xl" />}
        label="Volver"
        className="hidden lg:absolute lg:-top-8 lg:right-[62px] lg:flex"
        onClick={onReturn}
      />
      {isPending ? (
        <Skeleton variant="rectangular" className="h-[296px] w-[400px]" />
      ) : (
        <div className="flex flex-col text-black gap-x-4 gap-y-[35px] text-sm">
          <div className="flex items-center">
            <span className="bg-sky-100 py-2 font-medium rounded-[6px] w-[80px] text-center block">
              Número:
            </span>
            <span className="font-normal ml-[10px] text-xs lg:text-sm">
              {letterData?.letterCode || ""}
            </span>
          </div>
          <div className="flex items-center">
            <span className="bg-sky-100 py-2 font-medium rounded-[6px] w-[80px] text-center block">
              Fecha:
            </span>
            <span className="font-normal ml-[10px] text-xs lg:text-sm">
              {letterData?.registrationDate || ""}
            </span>
          </div>
          <div className="flex items-center">
            <span className="bg-sky-100 py-2 font-medium rounded-[6px] w-[80px] text-center block">
              Cliente:
            </span>
            <span className="font-normal ml-[10px] text-xs lg:text-sm">
              {letterData?.clientName || ""}
            </span>
          </div>
          <div className="flex items-center">
            <span className="bg-sky-100 py-2 font-medium rounded-[6px] w-[80px] text-center block">
              Empresa:
            </span>
            <span className="font-normal ml-[10px] text-xs lg:text-sm">
              {letterData?.companyName || ""}
            </span>
          </div>
        </div>
      )}
      {
        isPending ? (
          <Skeleton variant="rectangular" className="h-[296px] w-[296px]" />
        ) : (      <form
          className="flex flex-col gap-y-5 lg:w-1/3"
          onSubmit={handleSubmit(onSubmit)}
        >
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
          <CustomButton
            type="submit"
            variant="primary"
            className="w-full mt-5 h-[47px] lg:h-[47px]"
            disabled={!isValid || isPendingMassiveValue || selectRow.length === 0}
          >
            Registrar
          </CustomButton>
        </form>)
      }
    </div>
  );
};
