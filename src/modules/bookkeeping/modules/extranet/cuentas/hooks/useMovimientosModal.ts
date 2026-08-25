import { useState } from "react";
import { Movimiento } from "../interfaces/movimiento.interface";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { exportarMovimientosCuenta, getMovimientos } from "../service/cuentas.service";

export const useMovimientosModal = (
  codEmp: string,
  codigoCuenta: number
) => {

  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [loading, setLoading] = useState(false);
  const [exportando, setExportando] = useState(false);
  const [buscado, setBuscado] = useState(false);

  const buscarMovimientos = async () => {
    try {

      if (!fechaInicio || !fechaFin) {
        toast.warning("Seleccione un rango de fechas")
        return
      }

      setLoading(true);
      const response = await getMovimientos(
        codEmp,
        codigoCuenta,
        fechaInicio,
        fechaFin
      )
      setMovimientos(response);
      setBuscado(true);

    } finally {
      setLoading(false);
    }
  };

  const exportarMovimientos = async () => {
    try {

      if (!fechaInicio || !fechaFin) {
        toast.warning("Seleccione un rango de fechas")
        return
      }

      setExportando(true);
      const response = await exportarMovimientosCuenta(
        codEmp,
        codigoCuenta,
        fechaInicio,
        fechaFin
      )

      await downloadFile(
        response,
        `movimientos-cuenta-${codigoCuenta}.xlsx`
      );
      toast.success("Excel descargado correctamente");

    } catch (error) {
      console.error("Error al exportar movimientos:", error);
      toast.error("No se pudo exportar los movimientos")
    } finally {
      setExportando(false);
    }
  };

  return {
    fechaInicio,
    fechaFin,
    setFechaInicio,
    setFechaFin,
    movimientos,
    loading,
    exportando,
    buscado,
    buscarMovimientos,
    exportarMovimientos
  };
};
