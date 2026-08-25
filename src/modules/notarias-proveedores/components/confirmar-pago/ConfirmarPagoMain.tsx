"use client";

import { useRouter } from "next/navigation";
import { useConfirmarPago } from "../../hooks/useConfirmarPago";
import { ConfirmarPagoFilterBox } from "./filterbox/ConfirmarPagoFilterBox";
import { ConfirmarPagoTable } from "./table/ConfirmarPagoTable";

export const ConfirmarPagoMain = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    watch,
    onSubmit,
    onReset,
    empresas,
    estados,
    loadingEmpresas,
    handleExport,
    empresaIdApplied,

    data,
    totalItems,
    isFetching,
    page,
    size,
    setPage,
    setSize,
  } = useConfirmarPago();

  return (
    <div className="space-y-4">
      <ConfirmarPagoFilterBox
        control={control}
        handleSubmit={handleSubmit}
        watch={watch}
        onSubmit={onSubmit}
        onReset={onReset}
        empresas={empresas}
        estados={estados}
        loadingEmpresas={loadingEmpresas}
        onExport={handleExport}
      />

      {empresaIdApplied !== null ? (
        <ConfirmarPagoTable
          data={data}
          totalItems={totalItems}
          isFetching={isFetching}
          page={page}
          size={size}
          onChangePage={setPage}
          onChangeSize={setSize}
          onPagar={(row) => router.push(`/intranet/notarias/confirmar-pago-solicitudes/pagar/${row.id}`)}
          onVista={(row) => router.push(`/intranet/notarias/confirmar-pago-solicitudes/vista/${row.id}`)}
          onDetalle={(row) => router.push(`/intranet/notarias/confirmar-pago-solicitudes/detalle/${row.id}`)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#C8CEDD] bg-white py-16 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#C8CEDD]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          <p className="text-sm font-medium text-[#3C4677]">Seleccione una empresa para ver las solicitudes</p>
          <p className="text-xs text-[#9FA4BC]">Use el filtro de empresa y presione &ldquo;Filtrar&rdquo; para cargar los resultados.</p>
        </div>
      )}
    </div>
  );
};
