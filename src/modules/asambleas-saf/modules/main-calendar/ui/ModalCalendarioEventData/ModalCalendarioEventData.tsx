
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { Skeleton } from '@mui/material';
import { useGetCalendarEventData } from './useGetCalendarEventData';
import { useMainCalendarContext } from '../../provider/MainCalendarProvider';
import { formatHourAmPm } from '@global/utils/formatDate';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface IModalCalendarioEventData {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalCalendarioEventData = ({
    isOpen,
    onClose,
}: IModalCalendarioEventData) => {
    const { calendarEventData: { year, codFon, meetingNumber }, modalCalendarioEventData } = useMainCalendarContext();
    const { calendarEventData, isFetchingCalendarEventData } = useGetCalendarEventData(year, codFon, meetingNumber);

    return (
        <>
            <CustomModal
                onClose={onClose}
                open={isOpen}
                width='950px'
            >
                {isFetchingCalendarEventData ? (
                    <Skeleton
                        variant='rectangular'
                        height={350}
                        width={"full"}
                    />
                ) :
                    (
                        <div className='flex flex-col items-center gap-4 text-blue-400 mt-4 px-4 pb-4'>
                            <h1 className='font-bold text-2xl text-left w-full'>Detalle de la asamblea</h1>

                            <div className="rounded-2xl border border-zinc-400 border-opacity-50  py-4 px-3 w-full">
                                <div className='w-full flex flex-col gap-2'>
                                    <div className="w-full grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                        <span className="font-medium">Fondo:</span>
                                        <span className="font-thin">{calendarEventData.fundCode + ' - ' +calendarEventData.fundName}</span>
                                    </div>
                                    <div className="w-full grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                        <span className="font-medium">Miembro CDV:</span>
                                        <span className="font-thin">{calendarEventData.cdvMember || "-"}</span>
                                    </div>
                                    <div className='grid grid-cols-2 gap-x-6'>
                                        <div className="grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Convocatoria:</span>
                                            <span className="font-thin">{meetingNumber == 1 ? "Primera" : "Segunda"} convocatoria</span>
                                        </div>
                                        <div className="grid grid-cols-[9rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Fecha y hora:</span>
                                            <span className="font-thin">{calendarEventData.callDate} - {calendarEventData.callHour ? formatHourAmPm(calendarEventData.callHour) : ""}</span>
                                        </div>
                                    </div>

                                    <div className='grid grid-cols-2 gap-x-6'>
                                        <div className="grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Quorum:</span>
                                            <span className="font-thin">
                                                {calendarEventData.quorumPercentage || "-"}{" "}
                                                {calendarEventData.quorumPercentage && "%" }
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-[9rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Tipo Quórum:</span>
                                            <span className="font-thin">{calendarEventData.quorumType || "-"}</span>
                                        </div>
                                    </div>
                                    <div className='grid grid-cols-2 gap-x-6'>
                                        <div className="grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Base operativa:</span>
                                            <span className="font-thin">
                                                {calendarEventData.operatingBase || "-"}{" "}
                                                {calendarEventData.operatingBase && "%"}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-[9rem,auto] gap-x-4 items-center">
                                            <span className="font-medium">Fecha de cierre:</span>
                                            <span className="font-thin">{calendarEventData.closingDate || "-"}</span>
                                        </div>
                                    </div>
                                    <div className="w-full grid grid-cols-[8rem,auto] gap-x-4 items-center">
                                        <span className="font-medium">Estado:</span>
                                        <span className="font-thin">{calendarEventData.statusDescription || "-"}</span>
                                    </div>

                                    <CustomButton
                                        className="!border-[#03aefe] !text-[#03aefe] hover:!bg-[#effcff] w-fit mx-auto !px-4"
                                        type="button" variant="outline"
                                        onClick={modalCalendarioEventData.closeModal}
                                    >
                                        Regresar
                                    </CustomButton>
                                </div>
                            </div>
                        </div>
                    )}
            </CustomModal>
        </>
    );
};
