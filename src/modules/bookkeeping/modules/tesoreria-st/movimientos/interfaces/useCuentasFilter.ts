import { useEffect, useState } from "react";
import { findEmpPatrim, getCuentaSaldoDetalle, getCuentasResumen } from "../service/movimientos.service";
import { CuentasFilterValues } from "../interfaces/cuentas-filter.interface";
import { PatrimonioOption } from "../interfaces/patrimonio-option.interface";
import { Empresa } from "../interfaces/empresa.interface"; 
import { toast } from 'react-toastify';
import { CuentaBancaria, CuentaOption } from "../interfaces/cuenta-option.interface";
import { CuentaSaldoDetalleResponse } from "../interfaces/cuenta-saldo-detalle.interface";

export const useCuentasFilter = () => {
  const [filters, setFilters] = useState<CuentasFilterValues>({
    patrimonio: "",
    cuenta: "",
    nombreDocumento: "",
    fechaInicio: "",
    fechaFin: ""
  });

  const [patrimonioOptions, setPatrimonioOptions] = useState<PatrimonioOption[]>([]);
  const [cuentasOptions, setCuentasOptions] = useState<CuentaOption[]>([]);
  const [saldoDetalleCuenta, setSaldoDetalleCuenta] = useState<CuentaSaldoDetalleResponse | null>(null)

  const [loadingPatrimonios, setLoadingPatrimonios] = useState(false);
  const [loadingCuentas, setLoadingCuentas] = useState(false);
  const [loadingSaldoDetalle, setLoadingSaldoDetalle] = useState(false)

  useEffect(() => {
    cargarPatrimonios();
  }, []);

  useEffect(() => {
    if (!filters.patrimonio) {
      setCuentasOptions([]);
      return;
    }

    cargarCuentas();
  }, [filters.patrimonio]);

  const cargarPatrimonios = async () => {
    try {
      setLoadingPatrimonios(true);

      const response = await findEmpPatrim();

      const patrimoniosFormateados = response.lista.map((emp: Empresa) => ({
        value: emp.codemp,
        label: `${emp.libreria.replace("PATRIM", "")} - ${emp.nomemp}`,
        codemp: emp.codemp,
        libreria: emp.libreria,
        nomemp: emp.nomemp
      }));

      setPatrimonioOptions(patrimoniosFormateados);
    } catch (error) {
      console.error("Error cargando patrimonios:", error);
      toast.error("Error al cargar los patrimonios. Intente nuevamente.");
    } finally {
      setLoadingPatrimonios(false);
    }
  };

  const cargarCuentas = async () => {
    try {
      setLoadingCuentas(true);

      const patrimonioSeleccionado = patrimonioOptions.find(
        p => p.value === filters.patrimonio
      );

      if (!patrimonioSeleccionado) return;

      const response = await getCuentasResumen(
        patrimonioSeleccionado.libreria,
        patrimonioSeleccionado.codemp
      );

      const cuentasFormateadas = response.cuentasBancarias.map(mapCuentaToOption);

      setCuentasOptions(cuentasFormateadas);

    } catch (error) {
      toast.error("Error al cargar cuentas bancarias.");
    } finally {
      setLoadingCuentas(false);
    }
  };

  const mapCuentaToOption = (cuenta: CuentaBancaria): CuentaOption => {
    const simbolo = cuenta.moneda === "Soles" ? "S/" : "$";

    return {
      value: cuenta.cuentaOrigen,
      label: cuenta.nombreBanco,
      numero: cuenta.cuentaOrigen,
      saldoFormateado: `${simbolo} ${cuenta.saldoDisponible.toLocaleString()}`,
      codigoBanco: cuenta.codigoBanco,
      codigoCuenta: cuenta.codigoCuenta,
      moneda: cuenta.moneda
    };
  };

  const handleChange = (name: keyof CuentasFilterValues, value: string) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBuscar = async () => {
    try {

      if (!filters.cuenta) {
        toast.warning("Seleccione una cuenta")
        return
      }

      const patrimonioSeleccionado = patrimonioOptions.find(
        p => p.value === filters.patrimonio
      )

      if (!patrimonioSeleccionado) return

      setLoadingSaldoDetalle(true)

      const response = await getCuentaSaldoDetalle(
        patrimonioSeleccionado.libreria,
        patrimonioSeleccionado.codemp,
        filters.cuenta
      )

      setSaldoDetalleCuenta(response)

    } catch (error) {
      toast.error("Error obteniendo detalle de cuenta")
    } finally {
      setLoadingSaldoDetalle(false)
    }
  };

  const handleLimpiar = () => {
    setFilters({
      patrimonio: "",
      cuenta: "",
      fechaInicio: "",
      nombreDocumento: "",
      fechaFin: ""
    });
  };

  return {
    filters,
    patrimonioOptions,
    cuentasOptions,
    saldoDetalleCuenta,
    loadingPatrimonios,
    loadingCuentas,
    loadingSaldoDetalle,
    handleChange,
    handleBuscar,
    handleLimpiar
  };
};