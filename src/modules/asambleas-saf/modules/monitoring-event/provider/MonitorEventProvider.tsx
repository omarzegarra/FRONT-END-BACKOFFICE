import { createContext, useContext, useState } from "react";
import { IAttendanceRealTimeResp, IAttendanceRTimeFiltersReq } from "../interface/monitor-event.interface";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";

interface MonitorEventContextType {
    listAttendanceRealTimeTable: IAttendanceRealTimeResp[];
    setListAttendanceRealTimeTable: (data: IAttendanceRealTimeResp[]) => void,
    urlSearchPagParams: IPaginationParams,
    setUrlSearchPagParams: (t: IPaginationParams) => void,
    attendanceFiltersBody: IAttendanceRTimeFiltersReq,
    setAttendanceFiltersBody: (t: IAttendanceRTimeFiltersReq) => void,
    searchTrigger: number,
    setSearchTrigger: React.Dispatch<React.SetStateAction<number>>,
    currentQuorum: number,
    setCurrentQuorum: (t: number) => void,
}

const MonitorEventContext = createContext<MonitorEventContextType | null>(
  null,
);

export const MonitorEventProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const [listAttendanceRealTimeTable, setListAttendanceRealTimeTable] = useState<IAttendanceRealTimeResp[]>([]);
  const [attendanceFiltersBody, setAttendanceFiltersBody] = useState<IAttendanceRTimeFiltersReq>();
  const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
  const [searchTrigger, setSearchTrigger] = useState(0);
  const [currentQuorum, setCurrentQuorum] = useState(0);

  const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
    setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
  };


  return (
    <MonitorEventContext.Provider
      value={{
        listAttendanceRealTimeTable,
        setListAttendanceRealTimeTable,
        urlSearchPagParams,
        setUrlSearchPagParams,
        attendanceFiltersBody,
        setAttendanceFiltersBody,
        searchTrigger,
        setSearchTrigger,
        currentQuorum, 
        setCurrentQuorum        
      }}
    >
      {children}
    </MonitorEventContext.Provider>
  )
}

export const useMonitorEventContext = (): MonitorEventContextType => {
  const context = useContext(MonitorEventContext);

  if (!context) {
    throw new Error(
      'useRegisterApplication must be used within a RegisterOrdersProvider',
    );
  }
  return context;
}