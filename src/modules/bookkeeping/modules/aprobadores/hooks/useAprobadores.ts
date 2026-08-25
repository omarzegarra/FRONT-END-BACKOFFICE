import { useEffect, useMemo, useState } from "react";
import { getAprobadores, updateAprobadores } from "../services/aprobadores.service";
import {
  AprobadoresResponse,
  EmpleadoOption,
} from "../interfaces/aprobadores.interface";
import { toast } from "react-toastify";

export const useAprobadores = () => {
  const [empleados, setEmpleados] = useState<EmpleadoOption[]>([]);
  const [aprobador1, setAprobador1] = useState<EmpleadoOption | null>(null);
  const [aprobador2, setAprobador2] = useState<EmpleadoOption | null>(null);

  const [initialValues, setInitialValues] = useState<{
    aprobador1: number | null;
    aprobador2: number | null;
  }>({ aprobador1: null, aprobador2: null });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response: AprobadoresResponse = await getAprobadores();

        const empleadosOptions = response.empleados.map((e) => ({
          value: e.codUsu,
          label: e.nombreCompleto,
        }));

        setEmpleados(empleadosOptions);

        const nivel1 = response.aprobadores.find((a) => a.nivel === 1);
        const nivel2 = response.aprobadores.find((a) => a.nivel === 2);

        if (nivel1) {
          const selected = empleadosOptions.find(
            (e) => e.value === nivel1.codUsu
          );
          setAprobador1(selected || null);
        }

        if (nivel2) {
          const selected = empleadosOptions.find(
            (e) => e.value === nivel2.codUsu
          );
          setAprobador2(selected || null);
        }

        setInitialValues({
          aprobador1: nivel1?.codUsu ?? null,
          aprobador2: nivel2?.codUsu ?? null,
        });
      } catch (error: any) {
        toast.error(error.message || "Error cargando aprobadores");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const opcionesAprobador1 = useMemo(
    () => empleados.filter((e) => e.value !== aprobador2?.value),
    [empleados, aprobador2]
  );

  const opcionesAprobador2 = useMemo(
    () => empleados.filter((e) => e.value !== aprobador1?.value),
    [empleados, aprobador1]
  );

  const hasChanges =
    aprobador1?.value !== initialValues.aprobador1 ||
    aprobador2?.value !== initialValues.aprobador2;

  const isValid = aprobador1 && aprobador2 && hasChanges;

  const handleGuardar = async () => {
    if (!aprobador1 || !aprobador2) return;

    try {
      setSaving(true);

      await updateAprobadores({
        aprobador1: aprobador1.value,
        aprobador2: aprobador2.value,
      });

      toast.success("Aprobadores actualizados correctamente");

      setInitialValues({
        aprobador1: aprobador1.value,
        aprobador2: aprobador2.value,
      });
    } catch (error: any) {
      toast.error(error.message || "Error al actualizar aprobadores");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setAprobador1(
      empleados.find((e) => e.value === initialValues.aprobador1) || null
    );
    setAprobador2(
      empleados.find((e) => e.value === initialValues.aprobador2) || null
    );
  };

  return {
    empleados,
    aprobador1,
    aprobador2,
    setAprobador1,
    setAprobador2,
    opcionesAprobador1,
    opcionesAprobador2,
    loading,
    saving,
    isValid,
    handleGuardar,
    handleCancel,
  };
};