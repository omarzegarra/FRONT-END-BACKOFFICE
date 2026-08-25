import { useEffect, useState } from "react";
import { FiltrosMantenimiento, MantenimientoItem, PageResponse } from "../interfaces/mantenimiento.interface";
import { getCategoriasPaginado, getEntidadesPaginado } from "../servicio/mantenimiento.service";

export const useMantenimientoTable = (
  filtros: FiltrosMantenimiento, 
  trigger: number,
  tab: "categoria" | "entidad"
) => {
  const [data, setData] = useState<MantenimientoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchData = async () => {
    if (!filtros.tipoPagoId && tab === "categoria") {
      setData([]);
      return;
    }

    setLoading(true);

    try {
        if (tab === "categoria") {
          const res = await getCategoriasPaginado({
            tipoPagoId: filtros.tipoPagoId,
            nombre: filtros.nombre,
            estado: filtros.estado,
            page,
            size,
          });

          const mapped = res.content.map((c: any) => ({
            id: c.id,
            tipoPago: c.tipoPagoNombre,
            entidad: c.nombre,
            categoria: null,
            estado: c.estado,
          }));

          setData(mapped);
          setTotalElements(res.totalElements);
          setTotalPages(res.totalPages);
        }

        if (tab === "entidad") {
          const res = await getEntidadesPaginado({
            tipoPagoId: filtros.tipoPagoId ?? undefined,
            categoriaId: filtros.categoriaId ?? undefined,
            tipoDocumento: filtros.tipoDocumentoId ?? undefined,
            numeroDocumento: filtros.numeroDocumento || undefined,
            nombre: filtros.nombre || undefined,
            estado: filtros.estado,
            page,
            size,
          });

          const mapped = res.content.map((e: any) => ({
            id: e.id,
            tipoPago: e.tipoPagoNombre,
            entidad: e.nombreRazonSocial,
            categoria: e.categoriaNombre,
            estado: e.estado,
          }));

          setData(mapped);
          setTotalElements(res.totalElements);
          setTotalPages(res.totalPages);
        }


      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
  };

  useEffect(() => {
    fetchData();
  }, [page, size, trigger, tab]);

  return {
    data,
    loading,
    page,
    size,
    totalPages,
    totalElements,
    setPage,
    setSize,
  };
};