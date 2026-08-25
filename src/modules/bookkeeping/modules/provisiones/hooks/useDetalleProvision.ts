import { useMemo, useState } from "react";
import { getProvisionById, aprobarProvision } from "../services/provisiones.service";
import { toast } from "react-toastify";

interface UseDetalleProvisionParams {
  idUser: number;
}

export const useDetalleProvision = ({ idUser }: UseDetalleProvisionParams) => {

  const [show, setShow] = useState(false);
  const [detalleProvision, setDetalleProvision] = useState<any>(null);
  const [loadingDetalle, setLoadingDetalle] = useState(false);

  const open = async (idProvision: number) => {
    if (!idProvision) return;

    try {
      setLoadingDetalle(true);
      setShow(true);

      const data = await getProvisionById(idProvision);
      setDetalleProvision(data);

    } catch (error) {
      toast.error("Error cargando detalle");
      setShow(false);
    } finally {
      setLoadingDetalle(false);
    }
  };

  const close = () => {
    setShow(false);
    setDetalleProvision(null);
  };

  const aprobar = async () => {
    if (!detalleProvision?.idPreviope) return;

    try {
      await aprobarProvision(detalleProvision.idPreviope, idUser);

      toast.success("Provisión aprobada correctamente");

      setDetalleProvision((prev: any) => ({
        ...prev,
        aprobadores: prev.aprobadores.map((a: any) =>
          a.codUsu === idUser ? { ...a, status: 1 } : a
        )
      }));

    } catch (error: any) {
      if (error?.response?.code === "NO_ES_APROBADOR") {
        toast.error("No estás autorizado para aprobar esta provisión");
      } else if (error?.response?.code === "YA_APROBADO") {
        toast.warning("Ya aprobaste esta provisión");
      } else {
        toast.error("Error al aprobar la provisión");
      }
    }
  };

  const miAprobacion = useMemo(() => {
    return detalleProvision?.aprobadores?.find(
      (a: any) => a.codUsu === idUser
    );
  }, [detalleProvision, idUser]);

  const puedeAprobar = miAprobacion?.status === 0;
  const yaAprobo = miAprobacion?.status === 1;

  return {
    show,
    detalleProvision,
    loadingDetalle,
    puedeAprobar,
    yaAprobo,
    open,
    close,
    aprobar
  };
};