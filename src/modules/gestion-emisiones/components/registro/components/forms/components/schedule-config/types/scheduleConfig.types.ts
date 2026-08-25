import type { Control } from "react-hook-form";

export interface ScheduleConfigContainerProps {
  control: Control<any>;
  isEdit?: boolean;
  nemonico?: string;
  initialData?: any;
}

export interface FilaCronogramaCoril {
  numeroCuota?: number;
  fechaPago?: string;
}
