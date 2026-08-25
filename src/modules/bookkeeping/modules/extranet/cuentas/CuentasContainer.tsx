"use client";

import React from "react";
import { useCuentasFilter } from "./hooks/useCuentasFilter";
import { CuentaRow, useCuentasTable } from "./hooks/useCuentasTable";
import CuentasFilterCard from "./components/CuentasFilter";
import CuentasTableCard from "./components/CuentasTable";
import MovimientosModal from "./components/modals/MovimientosModal";

const CuentasContainer: React.FC = () => {
  const filterHook = useCuentasFilter();
  const tableHook = useCuentasTable(
    filterHook.saldoDetalleCuenta
  );

  const [showMovimientos, setShowMovimientos] = React.useState(false);
  const [cuentaSeleccionada, setCuentaSeleccionada] = React.useState<CuentaRow | null>(null);

  const handleVerMovimientos = (row: CuentaRow) => {
    setCuentaSeleccionada(row);
    setShowMovimientos(true);
  };

  const patrimonioSeleccionado = filterHook.patrimonioOptions.find(
    p => p.value === filterHook.filters.patrimonio
  );

  return (
    <div className="p-6">

      <CuentasFilterCard
          patrimonio={filterHook.filters.patrimonio}
          cuenta={filterHook.filters.cuenta}
          patrimonioOptions={filterHook.patrimonioOptions}
          cuentasOptions={filterHook.cuentasOptions}
          loadingPatrimonios={filterHook.loadingPatrimonios}
          loadingCuentas={filterHook.loadingCuentas}
          onChange={filterHook.handleChange}
          onBuscar={filterHook.handleBuscar}
          onLimpiar={filterHook.handleLimpiar}
      />

      <CuentasTableCard
        data={tableHook.data}
        loading={filterHook.loadingSaldoDetalle}
        onVerMovimientos={handleVerMovimientos}
      />

      {showMovimientos && cuentaSeleccionada && (
        <MovimientosModal
          banco={cuentaSeleccionada.banco}
          cuenta={cuentaSeleccionada.numeroCuenta}
          codigoCuenta={cuentaSeleccionada.codigoCuenta}
          codEmp={patrimonioSeleccionado.codemp}
          onClose={() => setShowMovimientos(false)}
        />
      )}
    </div>
  );
};

export default CuentasContainer;