import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { createContext, useContext, useState } from "react";
import { IAsambleaDatesAvisosFormatted, IAsambleaDatesFormatted } from "../interface/main-calendar";


interface MainCalendarContextType {
    modalCalendarioEventData: IModals;
    openModalCalendarioEventData: (req: IAsambleaDatesFormatted) => void;
    calendarEventData: IAsambleaDatesFormatted | undefined;
    calendarNoticeEventData: IAsambleaDatesAvisosFormatted[] | undefined;
    modalCalendarNoticeEventData: IModals;
    openModalCalendarioNoticeEventData: (req: IAsambleaDatesAvisosFormatted[]) => void;
}

const MainCalendarContext = createContext<MainCalendarContextType | null>(
    null,
);

export const MainCalendarProvider = ({
    children
}: {
    children: React.ReactNode
}) => {
    const modalCalendarioEventData = useModal();
    const [calendarEventData, setCalendarEventData] = useState<IAsambleaDatesFormatted>();
    const [calendarNoticeEventData, setCalendarNoticeEventData] = useState<IAsambleaDatesAvisosFormatted[]>();

    const modalCalendarNoticeEventData = useModal();
    
    const openModalCalendarioEventData = (req: IAsambleaDatesFormatted) => {
        setCalendarEventData(req);
        modalCalendarioEventData.openModal();
    }

    const openModalCalendarioNoticeEventData = (req: IAsambleaDatesAvisosFormatted[]) => {
        setCalendarNoticeEventData(req);
        modalCalendarNoticeEventData.openModal();
    }

    return (
        <MainCalendarContext.Provider
            value={{
                modalCalendarioEventData,
                openModalCalendarioEventData,
                calendarEventData,
                calendarNoticeEventData,
                openModalCalendarioNoticeEventData,
                modalCalendarNoticeEventData
            }}
        >
            {children}
        </MainCalendarContext.Provider>
    )
}


export const useMainCalendarContext = (): MainCalendarContextType => {
    const context = useContext(MainCalendarContext);

    if (!context) {
        throw new Error(
            'useMainCalendarContext must be used within a MainCalendarProvider',
        );
    }
    return context;
}