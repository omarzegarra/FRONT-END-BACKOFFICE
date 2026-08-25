import { useCallback, useRef, useState } from "react";
import { DecisionPayload, IResumenResponse, SincronizacionState, SincronizacionStep } from "../../interface/sincronizacion.interface";
import { confirmarMasivo, getPendientes, getProgreso, getResumen, iniciarAnalisis, iniciarExtraccion, iniciarMigracion, registrarDecision, sugerirMasivo } from "../../service/sincronizacion.service";
import { showCustomToast } from "modules/public-funds/modules/simulator/atoms/CustomToast";
import { useSincronizacionStore } from "../../store/useSincronizacionStore";
import { POLLING_INTERVAL } from "../../const";

const getPendientesCount = (resumen: IResumenResponse | null) => resumen?.pendientes ?? resumen?.pendientesDecision ?? 0;

export const useSincronizacion = () => {
  const state = useSincronizacionStore();
  const setState = useSincronizacionStore((s) => s.setState);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const closeModal = useCallback(() => {
    setState((prev) => ({
      ...prev,
      modalOpen: false,
    }));
  }, []);

  const resetModal = useCallback(() => {
      stopPolling();
      useSincronizacionStore.getState().resetState();
      localStorage.removeItem('sincronizacion-store');
  }, [stopPolling]);

  const cargarResumenYPendientes = useCallback(async (tipoDivergencia = "") => {
    const [resumenRes, pendientesRes] = await Promise.all([
      getResumen(),
      getPendientes({
        page: 0,
        size: 20,
        tipoDivergencia,
      }),
    ]);

    setState((prev) => ({
      ...prev,
      resumen: resumenRes.success ? resumenRes.data : null,
      pendientes: pendientesRes.success ? pendientesRes.data : null,
    }));
  }, []);

  const inferirStep = (resumen: IResumenResponse | null): SincronizacionStep => {
      if (!resumen || resumen.totalCuentas === 0) return "idle";

      const pendientes = resumen.pendientesDecision ?? resumen.pendientes ?? 0;

      if (pendientes > 0) return "decisiones";

      return "decisiones"; // si hay datos de resumen, mínimo estamos en decisiones
  };

  const openModal = useCallback(async () => {
      setState((prev) => ({ ...prev, modalOpen: true }));

      try {
          const [resumenRes, pendientesRes] = await Promise.all([
              getResumen(),
              getPendientes({ page: 0, size: 20, tipoDivergencia: state.tipoDivergencia }),
          ]);

          const resumen = resumenRes.success ? resumenRes.data : null;
          const pendientes = pendientesRes.success ? pendientesRes.data : null;

          setState((prev) => ({
              ...prev,
              resumen,
              pendientes,
              step: (prev.step === "idle" || prev.step === "completado" || prev.step === "error") 
                  ? inferirStep(resumen) 
                  : prev.step,
          }));

      } catch {
          setState((prev) => ({ ...prev, resumen: null, pendientes: null }));
      }
  }, [state.tipoDivergencia]);

  const pollProgreso = useCallback(
    (idTarea: number, onComplete: () => void) => {
      stopPolling();

      const poll = async () => {
        try {
          const response = await getProgreso(idTarea);

          if (!response.success || !response.data) return;

          setState((prev) => ({
            ...prev,
            progreso: response.data,
          }));

          if (response.data.estado === "COMPLETADO" || response.data.estado === "FINALIZADO_OK" || response.data.estado === "FINALIZADO_CON_ERRORES") {
            stopPolling();
            onComplete();
          }

          if (response.data.estado === "ERROR" || response.data.estado === "FALLIDO") {
            stopPolling();
            setState((prev) => ({
            ...prev,
            step: "error",
            error: response.data.mensajeError || "Error en el proceso",
            }));
          }
        } catch {
          stopPolling();
          setState((prev) => ({
            ...prev,
            step: "error",
            error: "Error al consultar progreso de sincronización",
          }));
        }
      };

      poll();
      pollingRef.current = setInterval(poll, POLLING_INTERVAL);
    }, [stopPolling]
  );

  const handleExtraccion = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      modalOpen: true,
      step: "extraccion",
      progreso: null,
      error: null,
    }));

    try {
      const response = await iniciarExtraccion();

      if (!response.success || !response.data) {
        throw new Error(response.message || "Error al iniciar extracción");
      }

      pollProgreso(response.data.idTarea, () => {
        setState((prev) => ({
          ...prev,
          step: "extraccion_completada",
        }));

        showCustomToast({
          titulo: "EXTRACCIÓN",
          mensaje: "Extracción completada correctamente",
          tipo: "success",
        });
      });
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        step: "error",
        error: error.message,
      }));
    }          
  }, [pollProgreso]);

  const handleAnalisis = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      step: "analisis",
      progreso: null,
      error: null,
    }));

    try {
      const response = await iniciarAnalisis();

      if (!response.success || !response.data) {
        throw new Error(response.message || "Error al iniciar análisis");
      }

      pollProgreso(response.data.idTarea, async () => {
        await cargarResumenYPendientes(state.tipoDivergencia);

        setState((prev) => ({
          ...prev,
          step: "decisiones",
        }));

        showCustomToast({
          titulo: "ANÁLISIS",
          mensaje: "Análisis completado correctamente",
          tipo: "success",
        });
      });
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        step: "error",
        error: error.message,
      }));
    }
  }, [pollProgreso, cargarResumenYPendientes, state.tipoDivergencia]);

  const handleTipoDivergenciaChange = useCallback(
    async (tipoDivergencia: string) => {
      setState((prev) => ({
        ...prev,
        tipoDivergencia,
      }));

      await cargarResumenYPendientes(tipoDivergencia);
    }, [cargarResumenYPendientes]
  );

  const handleDecision = useCallback(
    async (payload: DecisionPayload) => {
      const response = await registrarDecision(payload);

      if (response.success) {
        showCustomToast({
          titulo: "DECISIÓN",
          mensaje: "Decisión registrada correctamente",
          tipo: "success",
        });

        await cargarResumenYPendientes(state.tipoDivergencia);
      }

      return response;
    }, [cargarResumenYPendientes, state.tipoDivergencia]
  );

  const handleSugerirMasivo = useCallback(async () => {
    const response = await sugerirMasivo();

    if (response.success) {
      showCustomToast({
        titulo: "SUGERENCIA",
        mensaje: "Sugerencia masiva aplicada correctamente",
        tipo: "success",
      });

      await cargarResumenYPendientes(state.tipoDivergencia);
    }

    return response;
  }, [cargarResumenYPendientes, state.tipoDivergencia]);

  const handleConfirmarMasivo = useCallback(async (motivo: string) => {
    const response = await confirmarMasivo({ motivo });

    if (response.success) {
      showCustomToast({
        titulo: "CONFIRMACIÓN",
        mensaje: "Decisiones confirmadas",
        tipo: "success",
      });

      await cargarResumenYPendientes(state.tipoDivergencia);
    }

    return response;
  }, [cargarResumenYPendientes, state.tipoDivergencia]);

  const handleMigracion = useCallback(async (onComplete?: () => void) => {

    const pendientes = getPendientesCount(state.resumen);

    if (pendientes > 0) {
      showCustomToast({
        titulo: "VALIDACIÓN",
        mensaje: `Hay ${pendientes} decisiones pendientes`,
        tipo: "error",
      });
      return;
    }

    setState((prev) => ({
      ...prev,
      step: "migracion",
      progreso: null,
      error: null,
    }));

    try {
      const response = await iniciarMigracion();

      if (!response.success || !response.data) {
        throw new Error(response.message || "Error al iniciar migración");
      }

      pollProgreso(response.data.idTarea, () => {
          setState((prev) => ({ ...prev, step: "completado" }));
          showCustomToast({
              titulo: "MIGRACIÓN",
              mensaje: "Migración completada correctamente",
              tipo: "success",
          });
          onComplete?.(); // ✅ ahora sí está en scope
      });
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        step: "error",
        error: error.message,
      }));
    }
  }, [pollProgreso, state.resumen]);

  return {
    ...state,
    openModal,
    closeModal,
    resetModal,
    handleExtraccion,
    handleAnalisis,
    handleDecision,
    handleSugerirMasivo,
    handleConfirmarMasivo,
    handleMigracion,
    handleTipoDivergenciaChange,
  };
};