import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { DocumentTextIcon } from "@global/icons";
import { currencyFormat } from "@global/utils/currencyFormat";
import { TableRow, CircularProgress } from "@mui/material";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { IFacturaTraspaso } from "modules/values/interfaces/response/factura-traspaso.interface";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { TABLE_COLUMNS_TRASPASO_FINANCIALO } from "../../const/table-columns";
import Tooltip from "@mui/material/Tooltip";
import { useState } from "react";
import { toast } from "react-toastify";
import { downloadInvoices } from "modules/values/services/traspaso-financialo.service";

interface Props {
  data: IFacturaTraspaso;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowTraspasoFinancialo = ({ data, virtualRow, rowVirtualizer }: Props) => {
  const { handleSelectRow, selectRow } = useRowSelection();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      setIsDownloading(true);
      const blob = await downloadInvoices(data.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = data.serieNroComprobante 
        ? `factura_${data.serieNroComprobante}.pdf` 
        : `facturas_proceso_${data.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success("Descarga iniciada con éxito");
    } catch (error: any) {
      toast.error(error.message || "Error al descargar las facturas");
    } finally {
      setIsDownloading(false);
    }
  };

  const renderEstadoInterno = (estado: string | null) => {
    switch (estado) {
      case "EN_COLA":
      case "PE":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200 shadow-sm">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-slate-400"></span>
            Cola
          </span>
        );
      case "CU":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 shadow-sm animate-pulse">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-blue-500 animate-ping"></span>
            En Curso
          </span>
        );
      case "CO":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200 shadow-sm">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-green-500"></span>
            Completado
          </span>
        );
      case "RE":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 shadow-sm">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-amber-500"></span>
            Rechazado
          </span>
        );
      case "ER":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200 shadow-sm">
            <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-red-500"></span>
            Error
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
            -
          </span>
        );
    }
  };

  return (
    <TableRow
      data-index={virtualRow.index}
      className={`${selectRow.includes(data as any) ? "bg-skyblue-150" : "bg-white"}`}
      ref={rowVirtualizer.measureElement}
      style={{
        transform: `translateY(${virtualRow.start}px)`,
        position: "absolute",
        width: "100%",
        display: "flex",
      }}
    >
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[0].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[0].width}` }}>
        <CustomCheckbox
          checked={selectRow.includes(data as any)}
          onChange={() => handleSelectRow(data as any)}
          disabled={['RE', 'CU', 'EN_COLA', 'CO'].includes(data.estadoFacturaInterno ?? '')}
        />
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[1].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[1].width}` }}>
        {data.serieNroComprobante}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[2].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[2].width}` }}>
        {data.clienteNombre}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[3].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[3].width}` }}>
        {data.emisorNombre}
      </CustomTableCell>
      <CustomTableCell
        align="center"
        sx={{
          width: TABLE_COLUMNS_TRASPASO_FINANCIALO[4].width,
          flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[4].width}`,
        }}
        className="hover:bg-skyblue-150 cursor-pointer transition-all duration-300 focus:outline-none focus:ring-0"
        onClick={handleDownload}
      >
        {isDownloading ? (
          <CircularProgress
            size={18}
            sx={{
              color: 'blue.200',
              marginRight: '10px',
            }}
          />
        ) : (
          <DocumentTextIcon
            sx={{
              marginRight: '10px',
              width: '20px',
              height: '20px',
              color: 'blue.200',
            }}
          />
        )}

        {data.idIsin}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[5].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[5].width}` }}>
        {data.fechaVencimiento}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[6].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[6].width}` }}>
        {data.tipoMoneda}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[7].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[7].width}` }}>
        {currencyFormat(data.importeTotal)}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[8].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[8].width}` }}>
        <Tooltip title={data.invoiceStateDescription || ""}>
          <span>
            {renderEstadoInterno(data.estadoFacturaInterno)}
          </span>
        </Tooltip>
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[9].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[9].width}` }}>
          {data.invoiceStateDescription || "-"}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[10].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[10].width}` }}>
          {data.idCarta || "-"}
      </CustomTableCell>
      <CustomTableCell align="center" sx={{ width: TABLE_COLUMNS_TRASPASO_FINANCIALO[11].width, flex: `0 1 ${TABLE_COLUMNS_TRASPASO_FINANCIALO[11].width}` }}>
          {data.idValor || "-"}
      </CustomTableCell>
    </TableRow>
  );
};
