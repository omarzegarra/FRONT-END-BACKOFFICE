import { CalendarInputIcon } from "@global/icons/CalendarInputIcon";
import React from "react";
import { ButtonActionChat } from "./ButtonActionChat";
import {
  CheckDirectionIcon,
  CheckIcon,
  CloseTransparentIcon,
} from "@global/icons";
import { useChatFormObservation } from "../../hooks/useChatFormObservation";
import { BoxChat } from "./BoxChat";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomFilesInput } from "@ui/Atoms/CustomFilesInput";
import { IChatFormObservation } from "../../interface/observations.interface";
import { formatCompleteDateCompliance } from "@global/utils/formatDate";

interface ChatFormObservationProps {
  data: IChatFormObservation;
  module: "card-management" | "complince-management";
}

export const ChatFormObservation = ({
  data,
  module,
}: ChatFormObservationProps) => {
  const {
    control,
    handleSubmit,
    isValid,
    onDownloadFile,
    handleSendApproveCustomer,
    customer,
  } = useChatFormObservation(data);

  const canAprove = data.observations.some(obs => obs.role === 'COMERCIAL');

  return (
    <form onSubmit={handleSubmit}>
      <div className="display flex items-center justify-between mt-5 gap-x-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1">
            <CalendarInputIcon sx={{ fontSize: "12px" }} />
            <span className="text-xs text-blue-400 font-medium">
              Fecha de observación:{" "}
            </span>
          </div>
          <span className="text-blue-400 text-xs font-normal">{data.date}</span>
        </div>
        {module === "complince-management" && canAprove && customer.statusType !== '1' && (
          <div className="flex gap-x-2">
            <ButtonActionChat
              icon={<CheckIcon sx={{ fontSize: "12px" }} />}
              title="Aprobar"
              className="border-[#12AC59] text-[#12AC59]"
              onClick={handleSendApproveCustomer}
            />
            {
              false && (
                <ButtonActionChat
                  icon={<CheckDirectionIcon sx={{ fontSize: "12px" }} />}
                  title="Ap. Gerencia"
                  className="border-blue-200 text-blue-200"
                />
              )
            }
            {
              false && (
                <ButtonActionChat
                  icon={<CloseTransparentIcon sx={{ fontSize: "12px" }} />}
                  title="Rechazar"
                  className="border-red-100 text-red-100"
                />
              )
            }
          </div>
        )}
      </div>
      <div className="flex flex-col w-full mt-5 gap-4">
        {data.observations.map((observation, index) => (
          <BoxChat
            key={observation.idMessage}
            message={observation.message}
            date={observation.dateSend}
            name={observation.user}
            files={observation.files}
            onDownloadFile={onDownloadFile}
          />
        ))}
      </div>
      {(customer.statusType === "1" && customer.idChat !== "0") ||
      (customer.statusType === "0" && customer.idChat !== "0") ? null : (
        <>
          <CustomTextarea
            classNameContainer="mt-6 min-h-none"
            classNameTextarea="bg-white"
            control={control}
            name="message"
            placeholder="Escribe tu comentario..."
          />
          <div className="mt-4 flex flex-col gap-4 items-start lg:justify-between lg:flex-row lg:items-end">
            <CustomFilesInput
              control={control}
              name="files"
              classNameContainer="flex-col-reverse lg:flex-col"
              classNameFiles="w-full lg:w-[600px]"
            />
            <CustomButton
              type="submit"
              variant="primary"
              sizes="sm"
              disabled={!isValid}
            >
              Enviar
            </CustomButton>
          </div>
        </>
      )}
    </form>
  );
};
