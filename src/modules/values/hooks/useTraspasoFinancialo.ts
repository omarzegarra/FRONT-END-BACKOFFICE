import { useState } from "react";
import { useTraspasoFinancialoQuery } from "./useTraspasoFinancialoQuery";
import { useRowSelection } from "@global/providers/RowSelectionProvider";

export const useTraspasoFinancialo = () => {
  const { resetSelectRow } = useRowSelection();

  // Estados para los nuevos parámetros del filtro de búsqueda
  const [codigoCliente, setCodigoCliente] = useState<number | undefined>(undefined);
  const today = new Date().toISOString().split("T")[0];
  const [fechaDesde, setFechaDesde] = useState<string>(today);
  const [fechaHasta, setFechaHasta] = useState<string | undefined>(undefined);

  // Filtros opcionales
  const [codObligado, setCodObligado] = useState<number | undefined>(undefined);
  const [numCarta, setNumCarta] = useState<string | undefined>(undefined);
  const [numValor, setNumValor] = useState<string | undefined>(undefined);
  const [idIsin, setIdIsin] = useState<string | undefined>(undefined);
  const [invoiceState, setInvoiceState] = useState<string | undefined>(undefined);
  const [observaciones, setObservaciones] = useState<string | undefined>(undefined);

  const [isSearched, setIsSearched] = useState<boolean>(true);

  // Paginación (Sincronizada con el Backend)
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  // Consulta a la API con todos los filtros estructurados
  const { dataFacturas, totalElements, totalPages, isFetchingFacturas } = useTraspasoFinancialoQuery({
    codigoCliente,
    fechaDesde,
    fechaHasta,
    codObligado,
    numCarta,
    numValor,
    idIsin,
    estadoFacturaInterno: invoiceState,
    observaciones,
    page,
    size
  }, isSearched);

  const setUrlParams = (newParams: any) => {
    if (newParams.page !== undefined) setPage(newParams.page);
    if (newParams.size !== undefined) setSize(newParams.size);
  };

  return {
    dataTableCustody: dataFacturas, // Retornamos los datos tal cual del backend ya que vienen paginados
    isFetchingCustody: isFetchingFacturas,
    totalElement: totalElements,
    totalPages,
    size,
    page,
    setUrlParams,
    resetSelectRow,

    // Filtros y setters expuestos
    codigoCliente,
    setCodigoCliente,
    fechaDesde,
    setFechaDesde,
    fechaHasta,
    setFechaHasta,
    codObligado,
    setCodObligado,
    numCarta,
    setNumCarta,
    numValor,
    setNumValor,
    idIsin,
    setIdIsin,
    invoiceState,
    setInvoiceState,
    observaciones,
    setObservaciones,
    isSearched,
    setIsSearched
  };
};
