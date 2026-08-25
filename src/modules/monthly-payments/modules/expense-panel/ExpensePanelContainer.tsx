"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { CustomModalSuccess } from "@ui/Atoms/CustomModalSuccess/CustomModalSuccess";
import { useClearRecords } from "modules/monthly-payments/hooks/useClearRecords";
import { FilterBoxExpensePanel } from "./ui/FilterBoxExpensePanel/FilterBoxExpensePanel";
import { ExpensePanelTable } from "./ui/ExpensePanelTable/ExpensePanelTable";
import { ModalProcessing } from "./ui/ModalProcessing/ModalProcessing";
import { useExpensePanelData } from "modules/monthly-payments/hooks/useExpensePanelData";
import { useProcessPayments } from "modules/monthly-payments/hooks/useProcessPayments";
import { useExpensePanelStore } from "modules/monthly-payments/store/useExpensePanelStore";
import { exportTableToCsv } from "modules/monthly-payments/adapter/export-csv.util";
import {
  EXPENSE_PANEL_TRX_COLUMNS,
} from "modules/monthly-payments/const";
import { IExpensePanelRow } from "modules/monthly-payments/interface/monthly-payments-ui.interface";

export const ExpensePanelContainer = () => {
  const { search, refresh, loadAll } = useExpensePanelData();
  const rows = useExpensePanelStore((s) => s.rows);
  const clearRows = useExpensePanelStore((s) => s.clearRows);

  const {
    phase,
    percent,
    processed,
    notProcessed,
    totalPks,
    sentPks,
    start,
    reset,
    countProcessable,
  } = useProcessPayments();

  const { clearRecords } = useClearRecords();

  const [procOpen, setProcOpen] = useState(false);

    // Estado del flujo de "Borrar Carga"
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [clearSuccessOpen, setClearSuccessOpen] = useState(false);
  const [deletedCount, setDeletedCount] = useState(0);

  // PROCESAR: abre el modal e inicia el proceso. Se envían todas las filas
  // con PKS y fecha de cierre válida; el hook aplica la validación de saldo
  // y calcula X (total PKS) e Y (PKS enviados) para el resumen del modal.
  const handleProcess = async () => {
    if (rows.length === 0) return;
    if (countProcessable(rows) === 0) {
      toast.info("No hay registros válidos para procesar.");
      return;
    }
    setProcOpen(true);
    await start(rows);
  };

  const handleCloseProcessing = () => {
    setProcOpen(false);
    reset();
    loadAll();   // ← recarga la tabla con Api 2 (totalidad de registros)
  };

    // BORRAR CARGA: paso 1 -> abrir confirmación
  const handleClearRequest = () => {
    if (rows.length === 0) {
      toast.info("No hay registros cargados para borrar.");
      return;
    }
    setConfirmClearOpen(true);
  };

  // BORRAR CARGA: paso 2 -> confirmado, llamar Api 5 y limpiar la tabla
  const handleConfirmClear = async () => {
    setConfirmClearOpen(false);
    try {
      const eliminados = await clearRecords();
      setDeletedCount(eliminados);
      clearRows(); // limpia la tabla -> 0 registros
      setClearSuccessOpen(true);
    } catch {
      // el toast de error ya lo maneja el hook
    }
  };

  // DESCARGAR EXCEL: exporta a CSV los registros actualmente en la tabla.
  const handleDownload = () => {
    if (rows.length === 0) {
      toast.info("No hay registros para descargar.");
      return;
    }

    const headers = [
      "Fondo",
      "Nombre del Fondo",
      "Fecha Cierre",
      "Moneda",
      "Banco",
      ...EXPENSE_PANEL_TRX_COLUMNS.map((c) => c.label),
      "Saldo Banco",
      "Saldo Final",
      "Observaciones",
    ];

    exportTableToCsv<IExpensePanelRow>({
      headers,
      rows,
      fileName: `panel-gastos-${new Date().toISOString().slice(0, 10)}`,
      mapRow: (r) => [
        r.codFondo,
        r.nombreFondo,
        r.fechaCierre,
        r.codMoneda,
        r.bancoCargo,
        ...EXPENSE_PANEL_TRX_COLUMNS.map((c) => (r[c.key] as any).value || ""),
        r.saldoBanco.value,
        r.saldoFinal.value,
        r.observaciones,
      ],
    });
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <FilterBoxExpensePanel
        onSearch={search}
        onRefresh={refresh}
        onDownload={handleDownload}
      />

      <ExpensePanelTable onProcess={handleProcess} onClearRequest={handleClearRequest} />

      <ModalProcessing
        open={procOpen}
        phase={phase}
        percent={percent}
        processed={processed}
        notProcessed={notProcessed}
        totalRecords={totalPks}
        sentToProcess={sentPks}
        onClose={handleCloseProcessing}
      />

            {/* Borrar Carga: confirmación previa */}
      <CustomModalConfirmation
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={handleConfirmClear}
        title="Borrar carga"
        content={`Se eliminarán todos los registros cargados (${rows.length}).`}
        question="¿Está seguro que desea borrar todos los registros?"
        labelPrimary="Sí, borrar"
        labelSecundary="Cancelar"
      />

      {/* Borrar Carga: resultado */}
      <CustomModalSuccess
        open={clearSuccessOpen}
        onClose={() => setClearSuccessOpen(false)}
        title="Registros eliminados"
        description={`Se eliminaron ${deletedCount} registro(s) correctamente.`}
      />
      
    </div>
  );
};
