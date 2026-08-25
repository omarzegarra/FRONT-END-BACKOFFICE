import { useState } from "react";

interface UseCuentasModalParams {
  detalleCuentas: any[];
}

export const useCuentasModal = ({ detalleCuentas }: UseCuentasModalParams) => {

  const [showModalCuentas, setShowModalCuentas] = useState(false);
  const [cuentasFiltradas, setCuentasFiltradas] = useState<any[]>([]);
  const [monedaModal, setMonedaModal] = useState<'Soles' | 'Dólares' | null>(null);

  const abrirModalCuentas = (moneda: 'Soles' | 'Dólares') => {
    const filtradas = detalleCuentas.filter(
      (c) => c.moneda === moneda
    );

    setMonedaModal(moneda);
    setCuentasFiltradas(filtradas);
    setShowModalCuentas(true);
  };

  const cerrarModalCuentas = () => {
    setShowModalCuentas(false);
    setMonedaModal(null);
    setCuentasFiltradas([]);
  };

  return {
    showModalCuentas,
    monedaModal,
    cuentasFiltradas,
    abrirModalCuentas,
    cerrarModalCuentas
  };
};