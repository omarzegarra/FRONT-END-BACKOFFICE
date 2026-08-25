import { useState, useRef } from "react";
import {
  registrarProvision,
  actualizarProvision,
  getProvisionById
} from "../services/provisiones.service";
import { toast } from "react-toastify";
import { NuevaProvisionForm, ProvisionItem } from "../interfaces/provisiones.interface";

interface UseNuevaProvisionModalParams {
  selectedPatrimonioObj: any;
  originadores: any[];
  onSuccess: () => void; // normalmente handleBuscar
}

export const useNuevaProvisionModal = ({
  selectedPatrimonioObj,
  originadores,
  onSuccess
}: UseNuevaProvisionModalParams) => {

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [show, setShow] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [savingProvision, setSavingProvision] = useState(false);

  const [documentoExistente, setDocumentoExistente] = useState<{
    nombre: string;
    tamanio: number;
  } | null>(null);

  const [formData, setFormData] = useState<NuevaProvisionForm>({
    fechaRegistro: '',
    concepto: '',
    cuentaOrigen: '',
    originador: '',
    moneda: '',
    monto: '',
    archivo: null,
    codigoBanco: 0,
    fechaVencimiento: ''
  });

  /* =========================
     OPEN NUEVA
  ========================== */
  const openNueva = () => {
    setIsEditing(false);
    setEditingId(null);
    setDocumentoExistente(null);

    setFormData({
      fechaRegistro: new Date().toISOString().split('T')[0],
      concepto: '',
      cuentaOrigen: '',
      originador: '',
      moneda: '',
      monto: '',
      archivo: null,
      codigoBanco: 0,
      fechaVencimiento: ''
    });

    setShow(true);
  };

  /* =========================
     OPEN EDITAR
  ========================== */
  const openEditar = async (provision: ProvisionItem) => {
    if (!provision.id_proviope) {
      toast.error("No se encontró el ID");
      return;
    }

    try {
      const data = await getProvisionById(Number(provision.id_proviope));

      setIsEditing(true);
      setEditingId(data.idPreviope);

      setFormData({
        fechaRegistro: data.fechRegistro,
        concepto: data.concepto,
        cuentaOrigen: data.cuenta,
        originador: data.codCliente?.toString(),
        moneda: data.moneda === 1 ? "PEN" : "USD",
        monto: data.monto?.toString(),
        archivo: null,
        codigoBanco: data.codigoBanco,
        fechaVencimiento: data.fechaVencimiento
      });

      setDocumentoExistente({
        nombre: data.nombreArchivo,
        tamanio: data.tamanioArchivo
      });

      setShow(true);

    } catch {
      toast.error("Error cargando la provisión");
    }
  };

  /* =========================
     CLOSE
  ========================== */
  const close = () => {
    setShow(false);
  };

  /* =========================
     SAVE
  ========================== */
  const save = async () => {

    if (!selectedPatrimonioObj) {
      toast.error("Seleccione patrimonio");
      return;
    }

    if (!formData.concepto ||
        !formData.cuentaOrigen ||
        !formData.originador ||
        !formData.moneda ||
        !formData.monto ||
        (!formData.archivo && !documentoExistente)
    ) {
      toast.error("Complete todos los campos requeridos");
      return;
    }

    setSavingProvision(true);

    try {

      const originadorSeleccionado = originadores.find(
        (o) => o.value === formData.originador
      );

      const monedaCodigo =
        formData.moneda === "PEN" ? "1" : "2";

      const payload = {
        codEmp: selectedPatrimonioObj.codemp,
        concepto: formData.concepto,
        cuenta: formData.cuentaOrigen,
        codCliente: originadorSeleccionado?.value,
        originador: originadorSeleccionado?.label,
        moneda: monedaCodigo,
        monto: formData.monto,
        archivo: formData.archivo,
        codigoBanco: formData.codigoBanco,
        fechaVencimiento: formData.fechaVencimiento
      };

      if (isEditing && editingId) {
        await actualizarProvision(editingId, payload);
        toast.success("Provisión actualizada correctamente");
      } else {
        await registrarProvision(payload as any);
        toast.success("Provisión registrada correctamente");
      }

      setShow(false);
      onSuccess();

    } catch {
      toast.error(
        isEditing
          ? "Error al actualizar la provisión"
          : "Error al guardar la provisión"
      );
    } finally {
      setSavingProvision(false);
    }
  };

  return {
    show,
    isEditing,
    savingProvision,
    formData,
    setFormData,
    documentoExistente,
    setDocumentoExistente,
    fileInputRef,
    openNueva,
    openEditar,
    close,
    save
  };
};