import { Fragment } from "react";
import { useLibroDiarioPreview } from "./hooks/useLibroDiarioPreview";
import { PreviewSkeleton } from "./PreviewSkeleton";
import { TituloResumen } from "./TituloResumen";
import { AccountingContext } from "./types/accounting";

interface LibroDiarioPreviewProps {
  context: AccountingContext | null;
}

export const LibroDiarioPreview = ({ context }: LibroDiarioPreviewProps) => {
  const { data, isLoading, isError } = useLibroDiarioPreview(context);

  if (isLoading) {
    return <PreviewSkeleton />;
  }

  if (isError || !data) {
    return (
      <div className="text-red-500 text-sm">
        No se pudo cargar la previsualización del Libro Diario.
      </div>
    );
  }

  const formatNumber = (value: number | string | null | undefined): string => {
    const num = Number(value);
    if (isNaN(num) || num === 0) return "";
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  };

  // Procesar data para agregar subtotales por documento
  const processedData: any[] = [];
  let currentCompro: number | null = null;
  let accDebe = 0;
  let accHaber = 0;

  let totalMesDebe = 0;
  let totalMesHaber = 0;

  const filaAcumAnterior = data.find((row: any) => row.esTotalAcumAnterior);
  const totalAcumAntDebe = filaAcumAnterior ? Number(filaAcumAnterior.montoDebe ?? 0) : 0;
  const totalAcumAntHaber = filaAcumAnterior ? Number(filaAcumAnterior.montoHaber ?? 0) : 0;

  data.forEach((row: any) => {
    // Si es fila especial (separador, subtotal o total día del backend)
    if (row.esSeparador || row.esSubtotal || row.esTotalDia) {
      // Antes del separador, insertar subtotal del último documento si hay acumulado
      if (row.esSeparador && currentCompro !== null) {
        processedData.push({
          _tipo: 'separador-documento',
        });
        processedData.push({
          _tipo: 'subtotal-documento',
          montoDebe: accDebe,
          montoHaber: accHaber,
        });
        // Reset acumuladores
        accDebe = 0;
        accHaber = 0;
        currentCompro = null;
      }
      
      // Solo agregamos el TOTAL POR DIA del backend
      if (row.esTotalDia) {
        processedData.push({ ...row, _tipo: 'total-dia' });
      }
      // Ignoramos esSeparador y esSubtotal del backend (ya los manejamos nosotros)
      return;
    }

    // Fila normal de movimiento
    // Detectar cambio de documento (compro)
    if (currentCompro !== null && row.compro !== currentCompro) {
      // Insertar subtotal del documento anterior
      processedData.push({
        _tipo: 'separador-documento',
      });
      processedData.push({
        _tipo: 'subtotal-documento',
        montoDebe: accDebe,
        montoHaber: accHaber,
      });
      // Reset para el nuevo documento
      accDebe = 0;
      accHaber = 0;
    }

    currentCompro = row.compro;
    const debe = Number(row.montoDebe ?? 0);
    const haber = Number(row.montoHaber ?? 0);

    accDebe += debe;
    accHaber += haber;

    totalMesDebe += debe;
    totalMesHaber += haber;

    processedData.push({ ...row, _tipo: 'movimiento' });
  });

  const totalAcumuladoDebe = totalAcumAntDebe + totalMesDebe;
  const totalAcumuladoHaber = totalAcumAntHaber + totalMesHaber;

   processedData.push({
    _tipo: "total-acum-anterior",
    montoDebe: totalAcumAntDebe,
    montoHaber: totalAcumAntHaber,
  });

  // Agregar fila de TOTAL MVTO MES al final
  processedData.push({
    _tipo: 'total-mes',
    montoDebe: totalMesDebe,
    montoHaber: totalMesHaber,
  });

  processedData.push({
    _tipo: "total-acumulado",
    montoDebe: totalAcumuladoDebe,
    montoHaber: totalAcumuladoHaber,
  });

  return (
    <div className="flex flex-col gap-4" id="libro-diario-pdf">
      <TituloResumen 
        nomEmpresa={context?.companyName} 
        tituloReporte={"SCOR407 LIBRO DIARIO POR NUMERO DE DOCUMENTO DEL: " + context?.periodo} 
      />

      <div className="border rounded overflow-x-auto">
        <table className="min-w-full text-sm font-mono">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-3 py-2 text-left">CUENTA</th>
              <th className="px-3 py-2 text-right">COMPRB</th>
              <th className="px-3 py-2 text-right">DOCUM.</th>
              <th className="px-3 py-2 text-right">CLTE</th>
              <th className="px-3 py-2 text-right">DIA</th>
              <th className="px-3 py-2 text-right">MONTO DEBE</th>
              <th className="px-3 py-2 text-right">MONTO HABER</th>
              <th className="px-3 py-2 text-right">MONTO $US</th>
              <th className="px-3 py-2 text-left">TEXTO</th>
            </tr>
          </thead>
          <tbody>
            {processedData.map((row: any, index: number) => {
              
              // Separador de documento (línea de guiones)
              if (row._tipo === 'separador-documento') {
                return (
                  <tr key={`sep-doc-${index}`} className="text-gray-500">
                    <td className="px-3 py-0" colSpan={5}></td>
                    <td className="px-3 py-0 text-right">-----------</td>
                    <td className="px-3 py-0 text-right">-----------</td>
                    <td className="px-3 py-0" colSpan={2}></td>
                  </tr>
                );
              }

              // Subtotal por documento
              if (row._tipo === 'subtotal-documento') {
                return (
                  <tr key={`subtotal-doc-${index}`} className="text-gray-900">
                    <td className="px-3 py-1" colSpan={5}></td>
                    <td className="px-3 py-1 text-right">{formatNumber(row.montoDebe)}</td>
                    <td className="px-3 py-1 text-right">{formatNumber(row.montoHaber)}</td>
                    <td className="px-3 py-1" colSpan={2}></td>
                  </tr>
                );
              }

              // TOTAL POR DIA
              if (row._tipo === 'total-dia') {
                return (
                  <tr key={`total-dia-${index}`} className="text-gray-900">
                    <td className="px-3 py-1" colSpan={2}></td>
                    <td className="px-3 py-1 text-left" colSpan={3}>TOTAL POR DIA ===&gt;</td>
                    <td className="px-3 py-1 text-right">{formatNumber(row.montoDebe)}</td>
                    <td className="px-3 py-1 text-right">{formatNumber(row.montoHaber)}</td>
                    <td className="px-3 py-1" colSpan={2}></td>
                  </tr>
                );
              }

              // TOTAL MVTO ACUM. ANTERIOR
              if (row._tipo === "total-acum-anterior") {
                return (
                  <tr
                    key={`total-acum-ant-${index}`}
                    className="bg-gray-100 font-semibold text-gray-900"
                  >
                    <td className="px-3 py-2" colSpan={2}></td>
                    <td className="px-3 py-2 text-left" colSpan={3}>
                      TOTAL MVTO ACUM. ANT ===&gt;
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoDebe)}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoHaber)}
                    </td>
                    <td className="px-3 py-2" colSpan={2}></td>
                  </tr>
                );
              }

              // TOTAL MVTO MES
              if (row._tipo === "total-mes") {
                return (
                  <tr
                    key={`total-mes-${index}`}
                    className="bg-gray-100 font-semibold text-gray-900"
                  >
                    <td className="px-3 py-2" colSpan={2}></td>
                    <td className="px-3 py-2 text-left" colSpan={3}>
                      TOTAL MVTO MES ===&gt;
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoDebe)}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoHaber)}
                    </td>
                    <td className="px-3 py-2" colSpan={2}></td>
                  </tr>
                );
              }

              // TOTAL MVTO ACUMULADO
              if (row._tipo === "total-acumulado") {
                return (
                  <tr
                    key={`total-acum-${index}`}
                    className="bg-gray-200 font-bold text-gray-900"
                  >
                    <td className="px-3 py-2" colSpan={2}></td>
                    <td className="px-3 py-2 text-left" colSpan={3}>
                      TOTAL MVTO ACUMULADO ===&gt;
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoDebe)}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {formatNumber(row.montoHaber)}
                    </td>
                    <td className="px-3 py-2" colSpan={2}></td>
                  </tr>
                );
              }

              // Fila normal de movimiento
              return (
                <tr key={`row-${index}`} className="border-t text-gray-900 page-break-avoid">
                  <td className="px-3 py-2 whitespace-nowrap">{row.cuenta.replace(/-/g, "")}</td>
                  <td className="px-3 py-2 text-right">{row.compro || ""}</td>
                  <td className="px-3 py-2 text-right">{row.refer || ""}</td>
                  <td className="px-3 py-2 text-right">{row.cencos || ""}</td>
                  <td className="px-3 py-2 text-right">{row.dia || ""}</td>
                  <td className="px-3 py-2 text-right">{formatNumber(row.montoDebe)}</td>
                  <td className="px-3 py-2 text-right">{formatNumber(row.montoHaber)}</td>
                  <td className="px-3 py-2 text-right">{formatNumber(row.montoMe)}</td>
                  <td className="px-3 py-2 text-xs">{row.texto}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};