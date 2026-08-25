import { useCallback, useEffect, useRef, useState } from "react";
import { ExchangeAdjustmentJobResponse } from "../../interface/accounting-close.interface";
import { JobState } from "../../interface/exchange-adjustment-job.types";
import { getExchangeAdjustmentJobStatus } from "../../services/exchange-adjustment.service";

interface UseExchangeAdjustmentProgressOptions {
  jobId: string | null;
  pollingInterval?: number;
  onComplete?: (data: ExchangeAdjustmentJobResponse) => void;
  onError?: (error: Error) => void;
}

interface UseExchangeAdjustmentProgressReturn {
  jobData: ExchangeAdjustmentJobResponse | null;
  isLoading: boolean;
  isPolling: boolean;
  error: Error | null;
  stopPolling: () => void;
  resetState: () => void;
}

const TERMINAL_STATES: JobState[] = ["COMPLETED", "FAILED", "CANCELLED"];

export const useExchangeAdjustmentProgress = ({
  jobId,
  pollingInterval = 1500,
  onComplete,
  onError,
}: UseExchangeAdjustmentProgressOptions): UseExchangeAdjustmentProgressReturn => {
  const [jobData, setJobData] = useState<ExchangeAdjustmentJobResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPolling, setIsPolling] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Refs para evitar problemas con closures
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onErrorRef = useRef(onError);
  const hasCompletedRef = useRef(false);

  // Actualizar refs cuando cambien los callbacks
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPolling(false);
  }, []);

  const resetState = useCallback(() => {
    stopPolling();
    setJobData(null);
    setError(null);
    setIsLoading(false);
    hasCompletedRef.current = false;
  }, [stopPolling]);

  useEffect(() => {
    // Si no hay jobId, no hacer nada
    if (!jobId) {
      return;
    }

    // Reset el flag de completado cuando cambia el jobId
    hasCompletedRef.current = false;
    setIsLoading(true);
    setIsPolling(true);
    setError(null);

    const fetchJobStatus = async () => {
      // Si ya completó, no hacer más requests
      if (hasCompletedRef.current) {
        return;
      }

      try {
        const response = await getExchangeAdjustmentJobStatus(jobId);

        if (!response.data) {
          throw new Error(response.message || "Error al obtener el estado del job");
        }

        const data = response.data;
        setJobData(data);
        setError(null);
        setIsLoading(false);

        // Verificar si llegamos a un estado terminal
        if (TERMINAL_STATES.includes(data.state)) {
          hasCompletedRef.current = true;
          
          // Detener el polling
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setIsPolling(false);

          // Llamar callbacks
          if (data.state === "COMPLETED") {
            onCompleteRef.current?.(data);
          } else if (data.state === "FAILED") {
            onErrorRef.current?.(new Error(data.errors?.join(", ") || "El proceso falló"));
          }
        }
      } catch (err) {
        const errorObj = err instanceof Error ? err : new Error("Error desconocido");
        setError(errorObj);
        setIsLoading(false);
        hasCompletedRef.current = true;
        
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsPolling(false);
        
        onErrorRef.current?.(errorObj);
      }
    };

    // Ejecutar inmediatamente
    fetchJobStatus();

    // Configurar el intervalo
    intervalRef.current = setInterval(fetchJobStatus, pollingInterval);

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [jobId, pollingInterval]); // Solo depende de jobId y pollingInterval

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  return {
    jobData,
    isLoading,
    isPolling,
    error,
    stopPolling,
    resetState,
  };
};