import { WarningIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { MessageRulesInfo } from "./MessageRulesInfo";


interface IModalRulesInformation {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalRulesInformationConcil = ({
    isOpen,
    onClose,
}: IModalRulesInformation) => {

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='600px'
        >
            <div className="px-3">
                <div className="flex flex-col items-center justify-center gap-y-5 mb-[21px] mt-[24px]">
                    <WarningIcon className="text-[60px]" />
                    
                    <h3 className="modal-title">
                        ¡Importante!
                    </h3>
                </div>
                <p className="text-blue-400 font-normal text-lg text-left mb-[40px] whitespace-pre-line">
                    <MessageRulesInfo />
                </p>
                <button
                    className="btn-blue-dark w-full font-medium text-lg h-[44px]"
                    onClick={onClose}
                >
                    Comprendido
                </button>
            </div>

        </CustomModal>
    );
};
