import { IAsambleaDatesAvisosFormatted, IAsambleaDatesAvisosResponse, IAsambleaDatesFormatted, IAsambleaDatesResponse, ICalendarEventData, ICalendarEventDataResponse } from "../interface/main-calendar";

export const formatAsambleaFondoDates = (item: IAsambleaDatesResponse): IAsambleaDatesFormatted => {
    return (
        {
            year: item.anio,
            codFon: item.codFon,
            fundName: item.nomFon,
            noticeDate: new Date(item.fecAviso),
            meetingDate: item.fconv,
            meetingNumber: item.nroConv,
        }
    )
}


export const formatAsambleaFondoDatesAvisos = (item: IAsambleaDatesAvisosResponse): IAsambleaDatesAvisosFormatted => {
    return (
        {
            codFon: item.codFondo,
            fundName: item.nombreFondo,
            noticeDate: item.fechaAviso,
        }
    )
}

export const groupAsambleaFondoByFechaAviso = (
    items: IAsambleaDatesAvisosFormatted[]
): Record<string, IAsambleaDatesAvisosFormatted[]> => {
    return items.reduce((acc, item) => {
        const dateKey = item.noticeDate;

        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }

        acc[dateKey].push(item);

        return acc;
    }, {} as Record<string, IAsambleaDatesAvisosFormatted[]>);
};

export const formatCalendarEventData = (item: ICalendarEventDataResponse): ICalendarEventData => {
    return (
        {
            fundName: item.nombreFondo,
            callDate: item.fechaConvocatoria ? item.fechaConvocatoria.split("T")[0] : "",
            callHour: item.fechaConvocatoria ? item.fechaConvocatoria.split("T")[1] : "",
            quorumCode: item.codTipoQuorum,
            quorumType: item.tipoQuorum,
            operatingBase: item.baseOperativa,
            cdvMember: item.miembroCdv,
            closingDate: item.fechaCierre,
            quorumPercentage: item.porcQuorum,
            status: item.estado,
            statusDescription: item.estadoDesc,
            fundCode: item.codFondo
        }
    );
}