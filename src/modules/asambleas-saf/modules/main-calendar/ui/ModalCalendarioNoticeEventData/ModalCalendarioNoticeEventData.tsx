import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useMainCalendarContext } from "../../provider/MainCalendarProvider";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { formatDateDDMMYYYY } from "@global/utils/formatDate";

interface IAsambleaDatesAvisosFormatted {
  isOpen: boolean;
  onClose: () => void;
}

export const ModalCalendarioNoticeEventData = ({
  isOpen,
  onClose,
}: IAsambleaDatesAvisosFormatted) => {
  const { calendarNoticeEventData, modalCalendarNoticeEventData } = useMainCalendarContext();
  return (
    <>
      <CustomModal
        onClose={onClose}
        open={isOpen}
        width='600px'
      >
        <div className='flex flex-col items-center gap-4 text-blue-400 mt-4 px-4 pb-4'>
          <h1 className='font-bold text-2xl text-left w-full'>Aviso de convocatoria {formatDateDDMMYYYY(calendarNoticeEventData.at(0).noticeDate)}</h1>
          <div className="rounded-2xl border border-zinc-400 border-opacity-50  py-4 px-3 w-full">
            <div className='w-full flex flex-col gap-6'>
              <h2 className="font-medium text-lg">Lista de fondos : {calendarNoticeEventData.length}</h2>
              <ul className="list-none space-y-3 text-slate-700 text-sm">
                {calendarNoticeEventData.map((notice, index) => (
                  <li key={index} className="leading-relaxed flex items-start">
                    <span className="mr-2">•</span>
                    <div className="grid grid-cols-[1rem,auto] gap-x-4">
                      <span className="font-medium text-slate-800">{notice.codFon}</span>
                      <span>{notice.fundName}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <CustomButton
                className="!border-[#5303fe] !text-[#5303fe] hover:!bg-[#effcff] w-fit mx-auto !px-4"
                type="button" variant="outline"
                onClick={modalCalendarNoticeEventData.closeModal}
              >
                Regresar
              </CustomButton>
            </div>
          </div>
        </div>
      </CustomModal>
    </>
  );
};