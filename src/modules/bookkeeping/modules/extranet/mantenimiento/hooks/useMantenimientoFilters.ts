import { useEffect, useState } from "react";
import { Categoria, FiltrosMantenimiento, TipoDocumento, TipoPago, TipoDocumentoResponse } from "../interfaces/mantenimiento.interface";
import { getCategorias, getTiposDocumento, getTiposPago } from "../servicio/mantenimiento.service";
import { mapTipoDocumento } from "../mappers/tipo-documento.mapper";
import { toast } from "react-toastify";

export const useMantenimientoFilters = () => {
  const [filtros, setFiltros] = useState<FiltrosMantenimiento>({
    tipoPagoId: null,
    categoriaId: null,
    tipoDocumentoId: null,
    numeroDocumento: "",
    nombre: "",
    estado: null,
  });

  const [tiposPago, setTiposPago] = useState<TipoPago[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [tiposDocumento, setTiposDocumento] = useState<TipoDocumento[]>([]);
  const [showCategoria, setShowCategoria] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [tp, td] = await Promise.all([
          getTiposPago(),
          getTiposDocumento(),
        ]);

        setTiposPago(tp);
        setTiposDocumento(td.map(mapTipoDocumento));
      } catch (error) {
        toast.error("Error cargando filtros");
      }
    };

    loadData();

  }, []);

  // 🔹 Cuando cambia tipo pago
  const handleTipoPagoChange = async (tipoPagoId: number | null) => {
    setFiltros((prev) => ({
      ...prev,
      tipoPagoId,
      categoriaId: null,
    }));

    // Mostrar categoría solo si es SERVICIO
    if (tipoPagoId === 1) {
      setShowCategoria(true);

      try {
        const cats = await getCategorias(tipoPagoId);
        setCategorias(cats);
      } catch {
        toast.error("Error cargando categorías");
      }
    } else {
      setShowCategoria(false);
      setCategorias([]);
    }
  };

  const handleCategoriaChange = (categoriaId: number | null) => {
    setFiltros((prev) => ({
      ...prev,
      categoriaId,
    }));
  };

  const handleTipoDocumentoChange = (tipoDocumentoId: string | null) => {
    setFiltros((prev) => ({
      ...prev,
      tipoDocumentoId,
      numeroDocumento: "",
    }));
  };

  const handleNumeroDocumentoChange = (numeroDocumento: string) => {
    setFiltros((prev) => ({ ...prev, numeroDocumento }));
  };

  const handleNombreChange = (nombre: string) => {
    setFiltros((prev) => ({
      ...prev,
      nombre,
    }));
  };

  const handleEstadoChange = (estado: boolean | null) => {
    setFiltros((prev) => ({
      ...prev,
      estado,
    }));
  };

  const limpiar = () => {
    setFiltros({
      tipoPagoId: null,
      categoriaId: null,
      tipoDocumentoId: null,
      numeroDocumento: "",
      nombre: "",
      estado: null,
    });
    setShowCategoria(false);
  };

  const buscar = () => {

    const tipo = tiposDocumento.find(
      (t) => t.id === filtros.tipoDocumentoId
    );

    if (tipo) {
      const len = filtros.numeroDocumento.length;

      if (
        len < tipo.longitudMin ||
        (tipo.longitudMax && len > tipo.longitudMax)
      ) {
        toast.error("Longitud de documento inválida");
        return;
      }
    }


    console.log("Buscar con filtros:", filtros);
    // 👉 luego conectar con tabla
  };

  return {
    filtros,
    tiposPago,
    categorias,
    tiposDocumento,
    showCategoria,
    handleTipoPagoChange,
    handleCategoriaChange,
    handleTipoDocumentoChange,
    handleNumeroDocumentoChange,
    handleNombreChange,
    handleEstadoChange,
    limpiar,
    buscar,
  };
};