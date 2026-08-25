import React from "react";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ObservarIcon, RevisorIcon } from "@global/icons";
import { IImportantFactsRowDisplay } from "../../../interfaces/important-facts.interface";

interface ImportantFactsReviewModalsProps {
  openApproveModal: boolean;
  openObserveModal: boolean;
  approving: boolean;
  observing: boolean;
  observeComment: string;
  observeRecord?: IImportantFactsRowDisplay;
  onCloseApproveModal: () => void;
  onCloseObserveModal: () => void;
  onConfirmApprove: () => void;
  onConfirmObserve: () => void;
  onObserveCommentChange: (value: string) => void;
}

export const ImportantFactsReviewModals = ({
  openApproveModal,
  openObserveModal,
  approving,
  observing,
  observeComment,
  observeRecord,
  onCloseApproveModal,
  onCloseObserveModal,
  onConfirmApprove,
  onConfirmObserve,
  onObserveCommentChange,
}: ImportantFactsReviewModalsProps) => {
  return (
    <>
      <CustomModal
        open={openApproveModal}
        onClose={onCloseApproveModal}
        width="600px"
        className="!rounded-2xl"
        classNameButton="!top-4 !right-4"
      >
        <div className="flex min-h-[382px] flex-col items-center gap-6 px-8 pb-8 pt-12 text-center">
          <div className="flex flex-1 flex-col items-center justify-center gap-5">
            <RevisorIcon sx={{ width: "60px", height: "60px" }} />
            <h3 className="font-medium text-[22px] leading-7 tracking-[-0.6px] text-[#14205B]">
              Aprobar hecho de importancia
            </h3>
            <p className="max-w-[452px] text-lg leading-7 text-[#14205B]">
              ¿Estás seguro que deseas aprobar este registro? Esta acción lo marcará como aprobado y no podrá editarse.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <CustomButton
              type="button"
              variant="outline"
              className="w-full"
              onClick={onCloseApproveModal}
              disabled={approving}
            >
              Cancelar
            </CustomButton>
            <CustomButton
              type="button"
              variant="primary"
              className="w-full"
              onClick={onConfirmApprove}
              disabled={approving}
            >
              {approving ? "Aprobando..." : "Aprobar"}
            </CustomButton>
          </div>
        </div>
      </CustomModal>

      <CustomModal
        open={openObserveModal}
        onClose={onCloseObserveModal}
        width="600px"
        className="!rounded-2xl"
        classNameButton="!top-4 !right-4"
      >
        <div className="flex min-h-[518px] flex-col items-center gap-6 px-8 pb-8 pt-12 text-center">
          <div className="flex w-full flex-1 flex-col items-center gap-6">
            <ObservarIcon sx={{ width: "60px", height: "60px" }} />
            <h3 className="font-medium text-[22px] leading-7 tracking-[-0.6px] text-[#14205B]">
              Observar hecho de importancia
            </h3>
            <div className="flex w-full flex-col items-start gap-2 text-left text-[#14205B]">
              <span className="text-xs leading-[18px] tracking-[0.2px]">HECHO DE IMPORTANCIA:</span>
              <p className="text-base leading-[26px] tracking-[-0.06px]">{observeRecord?.primerResumen ?? "-"}</p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 text-left">
              <label className="text-xs leading-4 text-[#14205B]">Observación</label>
              <textarea
                value={observeComment}
                onChange={(event) => onObserveCommentChange(event.target.value)}
                placeholder="Digite observación"
                disabled={observing}
                className="h-[90px] w-full resize-none rounded-md border border-[#777EA0] bg-white p-2.5 text-sm leading-4 tracking-[-0.2px] text-[#14205B] outline-none placeholder:text-[#777EA0] disabled:cursor-not-allowed disabled:bg-[#E8E9EF]"
              />
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <CustomButton
              type="button"
              variant="outline"
              className="w-full"
              onClick={onCloseObserveModal}
              disabled={observing}
            >
              Cancelar
            </CustomButton>
            <CustomButton
              type="button"
              variant="primary"
              className={`w-full ${!observeComment.trim() ? "!bg-[#9FB1CE] !text-[#D1DDF1]" : ""}`}
              onClick={onConfirmObserve}
              disabled={observing || !observeComment.trim()}
            >
              {observing ? "Observando..." : "Observar"}
            </CustomButton>
          </div>
        </div>
      </CustomModal>
    </>
  );
};
