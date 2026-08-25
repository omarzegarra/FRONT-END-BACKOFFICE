import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { IAlineamientoCuentaMaestra, ICuentaMaestraItem } from "../../interface/plan-contable-maestro.interface";
import { getAlineamientosCuentaMaestra, getCuentasMaestrasList, registrarAlineamientoCuentaMaestra } from "../../service/plan-contable-maestro.service";
import { showCustomToast } from "modules/public-funds/modules/simulator/atoms/CustomToast";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { TableRow } from "@mui/material";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface FormValues {
  cuentaMaestra: string;
}

export const ModalAlineamiento = ({ open, onClose }: Props) => {
  const { control, watch, reset } = useForm<FormValues>({
    defaultValues: { cuentaMaestra: "" },
  });

  const cuentaSeleccionada = watch("cuentaMaestra");

  const [ cuentas, setCuentas ] = useState<ICuentaMaestraItem[]>([]);
  const [ alineamientos, setAlineamientos ] = useState<IAlineamientoCuentaMaestra[]>([]);
  const [ loadingCuentas, setLoadingCuentas ] = useState(false);
  const [ loadingAlineamientos, setLoadingAlineamientos ] = useState(false);
  const [ target, setTarget ] = useState<IAlineamientoCuentaMaestra | null>(null);
  const [ observacion, setObservacion ] = useState("");
  const [ savingAlineamiento, setSavingAlineamiento ] = useState(false);

  const cuentaMaestraId = Number(cuentaSeleccionada);
  const cuentaMaestraSeleccionada = cuentas.find((item) => item.id === cuentaMaestraId);

  const cuentaOptions = useMemo(() => {
    return cuentas.map((item) => ({
      value: String(item.id),
      label: `${item.cuenta?.trim()} — ${item.nombreCuenta?.trim()}`,
      data: item,
    }));
  }, [cuentas]);

  const alineamientosList = Array.isArray(alineamientos) ? alineamientos : [];

  const normalizarEstado = (estado?: string) => String(estado ?? "").toUpperCase();

  const getCuentaLegacy = (item: IAlineamientoCuentaMaestra) => {
    if (item.cuentaLegacy) return item.cuentaLegacy;

    if (
      [ item.rubro, item.cuenta, item.scta, item.auxl, item.subaux, item.subau1 ].every(
        (value) => value !== undefined && value !== null
      )
    ) {
      return `${item.rubro}.${item.cuenta}.${item.scta}.${item.auxl}.${item.subaux}.${item.subau1}`;
    }

    return "—";
  };

  const parseCuentaLegacy = (cuentaLegacy: string) => {
    const segmentos = cuentaLegacy.split(".").map((segmento) => Number.parseInt(segmento, 10));

    if (segmentos.length !== 6 || segmentos.some(Number.isNaN)) {
      throw new Error("Cuenta legacy inválida");
    }

    return {
      rubro: segmentos[0],
      cuenta: segmentos[1],
      scta: segmentos[2],
      auxl: segmentos[3],
      subaux: segmentos[4],
      subau1: segmentos[5],
    };
  };

  const getSegmentosAlineamiento = (item: IAlineamientoCuentaMaestra) => {
    const valores = [ item.rubro, item.cuenta, item.scta, item.auxl, item.subaux, item.subau1 ];

    if (valores.every((value) => typeof value === "number" && Number.isFinite(value))) {
      return {
        rubro: item.rubro!,
        cuenta: item.cuenta!,
        scta: item.scta!,
        auxl: item.auxl!,
        subaux: item.subaux!,
        subau1: item.subau1!,
      };
    }

    return parseCuentaLegacy(getCuentaLegacy(item));
  };

  const resumen = useMemo(() => {
    const alineadas = alineamientosList.filter((item) => normalizarEstado(item.estado) === "ALINEADA").length;
    const pendientes = alineamientosList.filter((item) => normalizarEstado(item.estado) === "PENDIENTE").length;
    const noExiste = alineamientosList.filter((item) => normalizarEstado(item.estado) === "NO_EXISTE").length;

    return {
      alineadas,
      pendientes,
      noExiste,
      total: alineamientosList.length,
    };
  }, [ alineamientosList ]);

  useEffect(() => {
    if (!open) return;

    const fetchCuentasAprobadas = async () => {
      setLoadingCuentas(true);

      try {
        const response = await getCuentasMaestrasList({
          page: 0,
          size: 1000,
          estado: "A",
        });

        setCuentas(response.data?.items ?? []);
      } finally {
        setLoadingCuentas(false);
      }
    };

    fetchCuentasAprobadas();
  }, [ open ]);

  const handleBuscarAlineamientos = async () => {
    if (!cuentaMaestraId) {
      showCustomToast({
        titulo: "VALIDACIÓN",
        mensaje: "Seleccione una cuenta",
        tipo: "error",
      });
      return;
    }

    setLoadingAlineamientos(true);

    try {
      const response = await getAlineamientosCuentaMaestra(cuentaMaestraId, 0, 20);
      const data = response.data as any;

      const lista = Array.isArray(data)
        ? data
        : Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data?.lista)
            ? data.lista
            : Array.isArray(data?.content)
              ? data.content
              : [];

      setAlineamientos(lista);
    } finally {
      setLoadingAlineamientos(false);
    }
  };

  const handleConfirmAlinear = async () => {
    if (!target || !cuentaMaestraId || savingAlineamiento) return;

    setSavingAlineamiento(true);

    try {
      const segmentos = getSegmentosAlineamiento(target);

      await registrarAlineamientoCuentaMaestra(cuentaMaestraId, {
        patrimonioId: target.patrimonioId,
        ...segmentos,
        observacion: observacion.trim() || "Alineamiento manual",
      });

      showCustomToast({
        titulo: "ALINEAMIENTO",
        mensaje: "Alineamiento registrado",
        tipo: "success",
      });

      setTarget(null);
      setObservacion("");
      await handleBuscarAlineamientos();
    } catch (error: any) {
      showCustomToast({
        titulo: "ERROR",
        mensaje: error.message ?? "No se pudo registrar el alineamiento",
        tipo: "error",
      });
    } finally {
      setSavingAlineamiento(false);
    }
  };

  const handleClose = () => {
    reset();
    setAlineamientos([]);
    setTarget(null);
    setObservacion("");
    onClose();
  };

  return (
    <>
      <CustomModal open={ open } onClose={ handleClose } width="1100px">
        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold text-blue-400">Alineamiento</h3>

          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-12 lg:col-span-9">
              <CustomSearchInput
                name="cuentaMaestra"
                label="Seleccione una cuenta aprobada"
                control={ control }
                width="100%"
                options={ cuentaOptions }
                loading={ loadingCuentas }
                placeholder="Seleccione una cuenta aprobada"
                variant="secondary"
              />
            </div>

            <div className="col-span-12 lg:col-span-3">
              <button
                type="button"
                className="w-full h-12 btn-blue"
                disabled={ loadingAlineamientos }
                onClick={ handleBuscarAlineamientos }
              >
                Buscar alineamientos
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <ResumenCard label="Patrimonios alineados" value={ resumen.alineadas } />
            <ResumenCard label="Pendientes" value={ resumen.pendientes } />
            <ResumenCard label="No existe" value={ resumen.noExiste } />
            <ResumenCard label="Total patrimonio" value={ resumen.total } />
          </div>

          <CustomTableContainer data={ alineamientosList }>
            <CustomTableHead>
              <TableRow>
                <CustomTableCell align="center">Patrimonio</CustomTableCell>
                <CustomTableCell align="center">Cuenta legacy</CustomTableCell>
                <CustomTableCell align="center">Nombre</CustomTableCell>
                <CustomTableCell align="center">Estado</CustomTableCell>
                <CustomTableCell align="center">Acción</CustomTableCell>
              </TableRow>
            </CustomTableHead>

            <CustomTableBody>
              { alineamientosList.map((row) => (
                <TableRow key={ `${row.patrimonioId}-${getCuentaLegacy(row)}` }>
                  <CustomTableCell align="center">
                    { row.patrimonio ?? `PATRIM${String(row.patrimonioId).padStart(3, "0")}` }
                  </CustomTableCell>

                  <CustomTableCell align="center">
                    { normalizarEstado(row.estado) === "NO_EXISTE" ? "—" : getCuentaLegacy(row) }
                  </CustomTableCell>

                  <CustomTableCell align="center">
                    { row.nombre ?? "—" }
                  </CustomTableCell>

                  <CustomTableCell align="center">
                    { normalizarEstado(row.estado) }
                  </CustomTableCell>

                  <CustomTableCell align="center">
                    { normalizarEstado(row.estado) === "PENDIENTE" ? (
                      <CustomButton onClick={() => setTarget(row)}>
                        Alinear
                      </CustomButton>
                    ) : (
                      <span>—</span>
                    ) }
                  </CustomTableCell>
                </TableRow>
              ))}
            </CustomTableBody>
          </CustomTableContainer>

          <div className="flex justify-end">
            <CustomButton variant="outline" onClick={ handleClose }>
              Cerrar
            </CustomButton>
          </div>
        </div>
      </CustomModal>

      <CustomModal open={ !!target } onClose={ () => setTarget(null) } width="560px">
        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-semibold text-blue-400">
            Confirmar alineamiento
          </h3>

          <p className="text-sm text-gray-700">
            ¿Confirma que la cuenta { target ? getCuentaLegacy(target) : "" } de{ " " }
            { target?.patrimonio ?? "" } corresponde a la cuenta maestra{ " " }
            { cuentaMaestraSeleccionada?.cuenta ?? "" }?
          </p>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Observación
            </label>
            <textarea
              value={ observacion }
              onChange={ (event) => setObservacion(event.target.value) }
              placeholder="Observación opcional"
              className="min-h-[110px] resize-none rounded-md border border-blue-400 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-200"
              maxLength={ 250 }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CustomButton
              variant="outline"
              onClick={ () => {
                setTarget(null);
                setObservacion("");
              } }
            >
              Cancelar
            </CustomButton>

            <CustomButton disabled={ savingAlineamiento } onClick={ handleConfirmAlinear }>
              { savingAlineamiento ? "Confirmando..." : "Confirmar" }
            </CustomButton>
          </div>
        </div>
      </CustomModal>
    </>
  );
};

const ResumenCard = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-lg border border-blue-100 bg-white px-4 py-3 shadow-sm">
    <p className="text-sm font-medium text-gray-500">{ label }</p>
    <p className="mt-2 text-2xl font-semibold text-blue-400">{ value }</p>
  </div>
);