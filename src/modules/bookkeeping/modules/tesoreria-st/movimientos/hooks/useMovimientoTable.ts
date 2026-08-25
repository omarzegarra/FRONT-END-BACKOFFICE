import { useState } from "react";
import { Movimiento } from "../interfaces/movimiento";
import { getMovimientos } from "../service/movimientos.service";

export type FetchParams = {
  esquema: string;
  codEmp: number;
  nroCuenta: string;
  nombreDocumento?: string;
  fechaInicio?: string;
  fechaFin?: string;
};

export const useMovimientoTable = () => {

  const [rows, setRows] = useState<Movimiento[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchData = async (
    params: FetchParams,
    newPage: number = 0,
    newSize: number = size
  ) => {
    try {
      setLoading(true);

      const response = await getMovimientos(
        params.esquema,
        params.codEmp,
        params.nroCuenta,
        params.nombreDocumento,
        params.fechaInicio,
        params.fechaFin,
        newPage,
        newSize
      );

      const data = response.data;

      setRows(data.content);
      setTotalElements(data.totalElements);
      setTotalPages(data.totalPages);
      setPage(data.number);
      setSize(data.size);

    } finally {
      setLoading(false);
    }
  };

  const nextPage = (params: FetchParams) => {
    if (page + 1 < totalPages) {
      fetchData(params, page + 1);
    }
  };

  const prevPage = (params: FetchParams) => {
    if (page > 0) {
      fetchData(params, page - 1);
    }
  };

  const changeSize = (params: FetchParams, newSize: number) => {
    fetchData(params, 0, newSize);
  };

  return {
    rows,
    loading,
    page,
    size,
    totalElements,
    totalPages,
    fetchData,
    nextPage,
    prevPage,
    changeSize
  };
};