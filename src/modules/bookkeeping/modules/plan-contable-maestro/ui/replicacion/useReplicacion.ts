import { useCallback, useEffect, useRef, useState } from "react";
import { IProgresoReplicacion } from "../../interface/replicacion.interface";
import { getErroresReplicacion, getProgresoReplicacion, iniciarReplicacion } from "../../service/replicacion.service";

export type ReplicacionStep = 'idle' | 'replicando' | 'completado' | 'error';

interface CuentaMaestraRow {
  id: number;
  cuenta: string;
  nombreCuenta: string;
}

interface UseReplicacionReturn {
  isOpen: boolean;
  step: ReplicacionStep;
  progreso: IProgresoReplicacion | null;
  errores: string[];
  cuentaActual: CuentaMaestraRow | null;
  openReplicacion: (cuenta: CuentaMaestraRow) => void;
  closeModal: () => void;
  iniciar: () => Promise<void>;
}

const POLLING_INTERVAL = 2000;

export const useReplicacion = (onSuccess?: () => void): UseReplicacionReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ReplicacionStep>('idle');
  const [progreso, setProgreso] = useState<IProgresoReplicacion | null>(null);
  const [errores, setErrores] = useState<string[]>([]);
  const [cuentaActual, setCuentaActual] = useState<CuentaMaestraRow | null>(null);

  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const idTareaRef = useRef<number | null>(null);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const fetchProgreso = useCallback(async () => {
    if (!idTareaRef.current) return;

    try {
      const response = await getProgresoReplicacion(idTareaRef.current);
      const data = response.data;
      setProgreso(data);

      if (data.estado === 'COMPLETADO') {
        stopPolling();
        setStep('completado');
        onSuccess?.();
      } else if (data.estado === 'ERROR') {
        stopPolling();
        setStep('error');
        
        const erroresResponse = await getErroresReplicacion(idTareaRef.current);
        setErrores(erroresResponse.data || []);
      }
    } catch (error) {
      console.error('Error fetching progreso:', error);
      stopPolling();
      setStep('error');
      setErrores(['Error al consultar el progreso de la replicación']);
    }
  }, [stopPolling, onSuccess]);

  const startPolling = useCallback(() => {
    stopPolling();
    fetchProgreso();
    pollingRef.current = setInterval(fetchProgreso, POLLING_INTERVAL);
  }, [fetchProgreso, stopPolling]);

  const openReplicacion = useCallback((cuenta: CuentaMaestraRow) => {
    setCuentaActual(cuenta);
    setStep('idle');
    setProgreso(null);
    setErrores([]);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    stopPolling();
    setIsOpen(false);
    setCuentaActual(null);
    idTareaRef.current = null;
  }, [stopPolling]);

  const iniciar = useCallback(async () => {
    if (!cuentaActual) return;

    try {
      setStep('replicando');
      const response = await iniciarReplicacion(cuentaActual.id);
      idTareaRef.current = response.data.idTarea;
      startPolling();
    } catch (error) {
      console.error('Error iniciando replicación:', error);
      setStep('error');
      setErrores(['Error al iniciar la replicación']);
    }
  }, [cuentaActual, startPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  return {
    isOpen,
    step,
    progreso,
    errores,
    cuentaActual,
    openReplicacion,
    closeModal,
    iniciar,
  };
};