import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { getRelatedList } from "../services/related-management.service";
import { mapRelatedToFormat } from "../adapter/related-management.adapter";
import { IUrlParamsRelated } from "../interfaces/related-management.interface";

const DEFAULT_SIZE = 10;

export const useConsultaVinculados = () => {
  const [filtros, setFiltros] = useState({ empresaId: "", nombre: "", nroDocumento: "" });
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [buscado, setBuscado] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElement, setTotalElement] = useState(0);

  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const hayFiltro = !!(filtros.nombre.trim() || filtros.nroDocumento.trim());

  const urlParams: IUrlParamsRelated = {
    empresaId: filtros.empresaId ? +filtros.empresaId : 0,
    nombre: filtros.nombre.trim(),
    nroDocumento: filtros.nroDocumento.trim(),
    tipoVinculacionId: "",
    relacionId: undefined as unknown as number,
    cargoId: undefined as unknown as number,
    estado: "",
    page,
    size,
  };

  const { data: consultaList = [], isFetching, isLoading } = useQuery({
    queryKey: ["consulta-vinculados-list", { ...urlParams }],
    queryFn: async () => {
      const raw = await getRelatedList(urlParams, { codUsuario, codModulo, codOpcion });
      setTotalPages(raw.data.totalPages);
      setTotalElement(raw.data.total);
      return mapRelatedToFormat(raw.data.data);
    },
    enabled: buscado && hayFiltro && !!codUsuario && !!codModulo && !!codOpcion,
  });

  const buscar = (empresaId: string, nombre: string, nroDocumento: string) => {
    setFiltros({ empresaId, nombre, nroDocumento });
    setPage(1);
    setBuscado(true);
  };

  const limpiar = () => {
    setFiltros({ empresaId: "", nombre: "", nroDocumento: "" });
    setPage(1);
    setBuscado(false);
    setTotalPages(0);
    setTotalElement(0);
  };

  const setUrlPage = (data: Partial<{ page: number; size: number }>) => {
    if (data.page) setPage(data.page);
    if (data.size) setSize(data.size);
  };

  return {
    consultaList,
    isLoading: isLoading || isFetching,
    buscado,
    hayFiltro,
    totalPages,
    totalElement,
    page,
    size,
    setUrlPage,
    buscar,
    limpiar,
  };
};
