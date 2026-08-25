import { useState } from "react";
import { MantenimientoItem } from "../interfaces/mantenimiento.interface";
import { toast } from "react-toastify";
import { actualizarEntidad, crearEntidad, getBancos, getCategorias, getEntidadById } from "../servicio/mantenimiento.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useEntidadModal = (onSuccess?: () => void) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [id, setId] = useState<number | null>(null);
  const [nombre, setNombre] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [tipoPagoId, setTipoPagoId] = useState("");
  const [tipoDocumentoId, setTipoDocumentoId] = useState("");
  const [numeroDocumento, setNumeroDocumento] = useState("");
  const [categoriasModal, setCategoriasModal] = useState<{id:number, nombre:string}[]>([]);

  const [codigoBanco, setCodigoBanco] = useState("");
  const [nroCuenta, setNroCuenta] = useState("");
  const [bancos, setBancos] = useState<{ id:number; nombre:string; codigo:string }[]>([]);


  const loadBancos = async () => {
    try {
      const data = await getBancos();
      setBancos(data);
    } catch {
      toast.error("Error cargando bancos");
    }
  };

  const handleTipoPagoChange = async (value: string) => {
    setTipoPagoId(value);
    setCategoriaId("");

    if (value === "1") {
      try {
        const cats = await getCategorias(Number(value));
        setCategoriasModal(cats);
      } catch {
        toast.error("Error cargando categorías");
      }
    } else {
      setCategoriasModal([]);
    }
  };


  const openCreate = async () => {
    setMode("create");
    reset();
    await loadBancos();
    setIsOpen(true);
  };

  const openEdit = async (item: MantenimientoItem) => {
    try {
        setMode("edit");
        setIsOpen(true);
        await loadBancos();
        const data = await getEntidadById(item.id);

        setId(data.id);
        setNombre(data.nombreRazonSocial);
        setTipoPagoId(String(data.tipoPagoId));
        setTipoDocumentoId(data.tipoDocumento);
        setNumeroDocumento(data.numeroDocumento);
        setCodigoBanco(data.codigoBanco);
        setNroCuenta(data.nroCuenta);

        // cargar categorías si es servicio
        if (data.tipoPagoId === 1) {
          const cats = await getCategorias(data.tipoPagoId);
          setCategoriasModal(cats);
          setCategoriaId(String(data.categoriaId));
        } else {
          setCategoriasModal([]);
          setCategoriaId("");
        }

      } catch (e) {
        console.error(e);
        toast.error("Error cargando entidad");
      }
  };

  const close = () => {
    setIsOpen(false);
    reset();
  };

  const reset = () => {
    setNombre("");
    setCategoriaId("");
    setTipoPagoId("");
    setTipoDocumentoId("");
    setNumeroDocumento("");
    setCodigoBanco("");
    setNroCuenta("");
    setId(null);
  };

  const submit = async (tiposDocumento: any[]) => {

      const esInstitucion = tipoPagoId === "2";

    if (mode === "edit" && !id) {
      toast.error("Entidad inválida");
      return;
    }

    if (!tipoPagoId) {
      toast.warning("Debe seleccionar tipo de pago");
      return;
    }

    if (!tipoDocumentoId) {
      toast.warning("Debe seleccionar tipo de documento");
      return;
    }

    if (!numeroDocumento.trim()) {
      toast.warning("Debe ingresar número de documento");
      return;
    }

    if (!nombre.trim()) {
      toast.warning("Debe ingresar nombre");
      return;
    }

      const tipo = tiposDocumento.find(
    (t) => t.value === tipoDocumentoId
  );

   if (tipo) {
      const len = numeroDocumento.length;

      if (len < tipo.min) {
        toast.error(`Debe tener mínimo ${tipo.min} dígitos`);
        return;
      }

      if (tipo.max && len > tipo.max) {
        toast.error(`Debe tener máximo ${tipo.max} dígitos`);
        return;
      }
    }

    if (esInstitucion) {
      if (!codigoBanco) return toast.warning("Seleccione banco");
      if (!nroCuenta) return toast.warning("Ingrese cuenta");
    }

    try {
      const username = useAuthStore.getState().user;

      if (mode === "create") {

        await crearEntidad({
          tipoPagoId: Number(tipoPagoId),
          categoriaId: categoriaId ? Number(categoriaId) : null,
          tipoDocumento: tipoDocumentoId,
          numeroDocumento,
          nombreRazonSocial: nombre,
          username,
          codigoBanco: esInstitucion ? Number(codigoBanco) : null,
          nroCuenta: esInstitucion ? nroCuenta : null,
        });

        toast.success("Entidad creada correctamente");
      } else if (mode === "edit" && id) {

          await actualizarEntidad(id, {
            tipoPagoId: Number(tipoPagoId),
            categoriaId: categoriaId ? Number(categoriaId) : null,
            tipoDocumento: tipoDocumentoId,
            numeroDocumento,
            nombreRazonSocial: nombre,
            estado: true,
            username,
            codigoBanco: esInstitucion ? Number(codigoBanco) : null,
            nroCuenta: esInstitucion ? nroCuenta : null,
          });

          toast.success("Entidad actualizada correctamente");
        }

      if (onSuccess) onSuccess();

      close();

    } catch (e: any) {
      console.error(e);
      toast.error(
        e?.response?.data?.message || "Error al guardar entidad"
      );
    }
  };

  return {
    isOpen,
    mode,
    id,
    nombre,
    categoriaId,
    tipoPagoId,
    tipoDocumentoId,
    numeroDocumento,
    codigoBanco,
    nroCuenta,
    bancos,
    setNombre,
    setCategoriaId,
    setTipoPagoId,
    setTipoDocumentoId,
    setNumeroDocumento,
    setCodigoBanco,
    setNroCuenta,
    openCreate,
    openEdit,
    onClose: close,
    onSubmit: submit,
    categoriasModal,
    handleTipoPagoChange,
  };
};