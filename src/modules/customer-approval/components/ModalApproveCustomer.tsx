import { WarningIcon } from "@global/icons";
import { IModalPropsComponent } from "@global/interface/modals.interface";
import { ConfirmationModal } from "@ui/Atoms/ConfirmationModal/ConfirmationModal";
import { CustomFilesInput } from "@ui/Atoms/CustomFilesInput";
import { CustomModal } from "@ui/CustomModal/CustomModal"
import { useApproveComplianceForm } from "modules/customer-registration/modules/compliance-management/compliance-plaft/hooks/useApproveCompliance";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
interface ModalSendApproveCustomer extends IModalPropsComponent {
  titleMessage?: string;
  handleConfirmApprove: () => void;
}
export const ModalApproveCustomer = ({ onClose, open, titleMessage, handleConfirmApprove }:ModalSendApproveCustomer) => {
    const {control, handleSendApproveCustomer} = useApproveComplianceForm()

    const {
        customer,
        setCustomer,
        setShowRequeriments
      } = useConsultCard();

    const handleApproveClient = async () => {
        await handleSendApproveCustomer();
        onClose();
        setCustomer(null)
        setShowRequeriments(false);
    }
  return (
    <CustomModal
      open={open}
      onClose={onClose}
    >
        <>
            <div className='flex flex-col justify-center items-center pt-5'>
                <WarningIcon className='!text-[60px]' />
                <h3 className='font-medium mt-5 text-sm text-blue-400 lg:text-xl'>
                    {titleMessage}
                </h3>
            </div>
            <div className="flex justify-center">

            </div>
            <p className="text-black text-center">Puede adjuntar archivos adicionales</p>
            <div className="mx-auto my-4">
                <CustomFilesInput
                    control={control}
                    name="files"
                    classNameContainer="flex-col-reverse lg:flex-col justify-center items-center"
                    classNameFiles="w-full lg:w-[600px] flex justify-center flex-wrap"
                />
            </div>
            <div className='grid grid-cols-1 gap-y-4 lg:grid-cols-2 lg:gap-x-6 mt-2'>
                <button
                    className='rounded-[10px] bg-[#E6E6E6] text-[#667085] font-medium text-base h-[44px] p-2'
                    onClick={onClose}
                >
                    No, regresar
                </button>
                <button
                    className='rounded-[10px] bg-[#44B200] text-white font-medium text-base h-[44px] p-2 disabled:opacity-50'
                    onClick={handleApproveClient}
                    // disabled={isPending}
                >
                    Sí, aprobar
                </button>
            </div>
        </>
      {/* <ConfirmationModal handleNextStep={handleSendSignature} handlePrevStep={onClose}  message={titleMessage} /> */}
    </CustomModal>
  )
}