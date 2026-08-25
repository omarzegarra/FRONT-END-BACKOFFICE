import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import { useEffect, useRef, useState } from 'react'
import { useGetAsambleaFondoDates } from '../../hooks/useGetAsambleaFondoDates';
import { EventSourceInput } from '@fullcalendar/core';
import { useMainCalendarContext } from '../../provider/MainCalendarProvider';
import esLocale from '@fullcalendar/core/locales/es';
import { useGetAsambleaFondoAvisos } from '../../hooks/useGetAsambleaFondoAvisos';
import { ECalendarEventTypes } from '../../const';
import { formatHourAmPm } from '@global/utils/formatDate';
import { useGetDiasFeriados } from 'modules/asambleas-saf/hooks/useGetDiasFeriados';
import { Tooltip } from '@mui/material';

export const Calendario = () => {
  const { openModalCalendarioEventData, openModalCalendarioNoticeEventData } = useMainCalendarContext();
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);
  const { fundDates } = useGetAsambleaFondoDates(currentYear, currentMonth);
  const [events, setEvents] = useState<EventSourceInput>([]);

  const { asambleaAvisoDates } = useGetAsambleaFondoAvisos(currentYear, currentMonth);
  const { listDiasFeriados } = useGetDiasFeriados();

  useEffect(() => {
    const mappedEvents = fundDates.map(fd => {
      const hour = fd.meetingDate ? fd.meetingDate.split("T")[1] : "";
      return (
        {
          id: `${fd.codFon}-${fd.year}-${fd.meetingNumber}`,
          title: `${hour ? formatHourAmPm(hour) : ""} - ${fd.meetingNumber == 1 ? "1ra" : "2da"} ${fd.fundName}`,
          date: fd.meetingDate,
          classNames: [`${fd.meetingNumber == 2 ? "first" : "second"}-event`],
          data: fd,
          type: ECalendarEventTypes.MEETING
        }
      )
    });

    setEvents((prevEvents: EventSourceInput) => {
      if (Array.isArray(prevEvents)) {
        return [...prevEvents, ...mappedEvents];
      }
      return prevEvents;
    });

  }, [fundDates]);

  useEffect(() => {
    const avisoEvents = Object.keys(asambleaAvisoDates).flatMap(dateKey => {
      const items = asambleaAvisoDates[dateKey];
      return ({
        id: `aviso-${dateKey}`,
        title: `Aviso de Convocatoria`,
        date: dateKey,
        classNames: ['aviso-event'],
        data: items,
        type: ECalendarEventTypes.NOTICE
      });
    });
    setEvents((prevEvents: EventSourceInput) => {
      if (Array.isArray(prevEvents)) {
        return [...prevEvents, ...avisoEvents];
      }
      return prevEvents;
    });
  }, [asambleaAvisoDates])

  const calendarRef = useRef<FullCalendar | null>(null);

const customButtons = {
  prevYear: {
    text: "<< Año anterior",
    click: () => {
      const api = calendarRef.current?.getApi();
      if (!api) return;

      const date = api.getDate();
      api.gotoDate(new Date(date.getFullYear() - 1, date.getMonth(), 1));
    }
  },
  nextYear: {
    text: "Año siguiente >>",
    click: () => {
      const api = calendarRef.current?.getApi();
      if (!api) return;

      const date = api.getDate();
      api.gotoDate(new Date(date.getFullYear() + 1, date.getMonth(), 1));
    }
  }
};

  return (
    <div className='w-full px-8 mt-8 text-black'>
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin,]}
        locale={esLocale}
        initialView="dayGridMonth"
        events={events}
        contentHeight="auto"
        aspectRatio={1.35}
        editable={false}
        eventStartEditable={false}
        eventDurationEditable={false}
        fixedWeekCount={false}
        showNonCurrentDates={false}
        headerToolbar={{
          left: "prevYear,nextYear",
          center: "title",
          right: "prev,next"
        }}
        dayCellClassNames={(args) => {
          const day = args.date.getDay();
          const dateStr = args.date.toISOString().split("T")[0];
          if (day === 0 || day === 6 || listDiasFeriados.includes(dateStr)) {
            return ["fc-weekend"];
          }
          return [];
        }}
        
        customButtons={customButtons}
        buttonText={{
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          day: "Día",
          prev: "<< Mes anterior",
          next: "Mes siguiente >>"
        }}
        datesSet={(arg) => {
          const start = arg.start;
          setCurrentYear(start.getFullYear());
          setCurrentMonth(start.getMonth() + 1);
        }}
        dayHeaderContent={(args) => {
          const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
          return days[args.date.getDay()];
        }}
        eventClick={(info) => {
          if (info.event.extendedProps.type === ECalendarEventTypes.NOTICE) {
            openModalCalendarioNoticeEventData(info.event.extendedProps.data);
          }
          if (info.event.extendedProps.type === ECalendarEventTypes.MEETING) {
            openModalCalendarioEventData(info.event.extendedProps.data);
          }
        }}
        initialDate={new Date()}    // TODO remove after tests
        eventContent={(arg) => (
          <Tooltip title={arg.event.title} placement="right" arrow>
            <div className="flex items-center gap-1 overflow-hidden hover:cursor-pointer">
              <span style={{ color: "inherit", fontSize: "10px" }}>●</span>
              <span className='truncate'>{arg.event.title}</span>
            </div>
          </Tooltip>
        )}
        weekends={false}
        buttonIcons={false}
      />
    </div>
  )
}
