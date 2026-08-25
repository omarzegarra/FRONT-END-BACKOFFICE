import { useMainCalendarContext } from "../provider/MainCalendarProvider";
import { Calendario } from "./Calendario/Calendario";
import { ModalCalendarioEventData } from "./ModalCalendarioEventData/ModalCalendarioEventData";
import { ModalCalendarioNoticeEventData } from "./ModalCalendarioNoticeEventData/ModalCalendarioNoticeEventData";
import "./styles.css"

export const MainCalendar = () => {
  const { modalCalendarioEventData, modalCalendarNoticeEventData } = useMainCalendarContext();

  return (
    <>
      {
        modalCalendarioEventData.open && (
          <ModalCalendarioEventData
            isOpen={modalCalendarioEventData.open}
            onClose={modalCalendarioEventData.closeModal}
          />
        )
      }
      {
        modalCalendarNoticeEventData.open && (
          <ModalCalendarioNoticeEventData
            isOpen={modalCalendarNoticeEventData.open}
            onClose={modalCalendarNoticeEventData.closeModal}
          />
        )
      }
      <Calendario />
    </>
  );
}

