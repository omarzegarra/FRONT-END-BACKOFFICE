export interface IAttendanceRealTimeResp {
  idRegistrant: string,
  firstname: number,
  lastname: number,
  role: string,
  numberDocument: string,
  email: string,
  quote: string,
  participation: string,
  statusMeeting: string,
  eventDate: string,
  codsaf: string,
  appliesQuorum: boolean,
  jointAccount: boolean,
  jointAccountId: string
}

export interface IAttendanceRTimeFiltersReq {
    convocationId: number,
    idRegistrant: string,
    meetingStatus: string
}

export interface IUpdAttendanceByRegistrantReq {
    idRegistrant: string,
    newStatus: string
}