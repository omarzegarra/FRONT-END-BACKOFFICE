import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { ICuentaMaestraItem } from "../../interface/plan-contable-maestro.interface";
import { descargarReporteReplicacion, getDetalleReplicacion, getDetalleReplicacionMasiva, getErroresReplicacion, getHistorialReplicacionesCuentaMaestra, getProgresoReplicacionById, getProgresoReplicacionMasiva, getUltimaReplicacion, getUltimaReplicacionCuentaMaestra, iniciarReplicacion, iniciarReplicacionMasiva } from "../../service/replicacion.service";
import { getCuentasMaestrasList } from "../../service/plan-contable-maestro.service";
import { showCustomToast } from "modules/public-funds/modules/simulator/atoms/CustomToast";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { LinearProgress, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { IProgresoReplicacionMasiva } from "../../interface/replicacion.interface";

interface CuentaInicial {
    id: number;
    cuenta: string;
    nombreCuenta: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  cuentaInicial?: CuentaInicial | null;
  cuentasIniciales?: CuentaInicial[];
}

interface FormValues {
    cuentaMaestra: string;
}

const POLLING_INTERVAL = 3000;

export const ModalReplicacionFiltro = ({
    open,
    onClose,
    cuentaInicial = null,
    cuentasIniciales = [],
}: Props) => {

    const { control, watch, reset, setValue } = useForm<FormValues>({
        defaultValues: { cuentaMaestra: "" }
    });

    const cuentaSeleccionada = watch("cuentaMaestra");
    const cuentaMaestraId = Number(cuentaSeleccionada);

    const pollingRef = useRef<NodeJS.Timeout | null>(null);

    const [ cuentas, setCuentas ] = useState<ICuentaMaestraItem[]>([]);
    const [ ultima, setUltima ] = useState<any | null>(null);
    const [ progreso, setProgreso ] = useState<any | null>(null);
    const [ historial, setHistorial ] = useState<any[]>([]);
    const [ loadingCuentas, setLoadignCuentas ] = useState(false);
    const [ loadingReplicar, setLoadingReplicar ] = useState(false);
    const [ loadingHistorial , setLoadingHistorial ] = useState(false);
    const [ detalle, setDetalle ] = useState<any[]>([]);
    const [ errores, setErrores ] = useState<any[]>([]);
    const [ vistaDetalle, setVistaDetalle ] = useState<"detalle" | "errores" | null>(null);

    const [detalleMasivo, setDetalleMasivo] = useState<any[]>([]);
    const [paginationDetalleMasivo, setPaginationDetalleMasivo] = useState<any | null>(null);
    const [loadingDetalleMasivo, setLoadingDetalleMasivo] = useState(false);

    const [detallePatrimonioMasivo, setDetallePatrimonioMasivo] = useState<any[]>([]);
    const [paginationPatrimonioMasivo, setPaginationPatrimonioMasivo] = useState<any | null>(null);
    const [idEjecucionDetalleMasivo, setIdEjecucionDetalleMasivo] = useState<number | null>(null);

    const [idLoteMasivo, setIdLoteMasivo] = useState<number | null>(null);
    const [progresoMasivo, setProgresoMasivo] = useState<IProgresoReplicacionMasiva | null>(null);

    const modoMasivo = cuentasIniciales.length > 0;
    const cuentasVisibles = cuentasIniciales.slice(0, 20);
    const cuentasOcultas = Math.max(cuentasIniciales.length - cuentasVisibles.length, 0);
    const porcentajeMasivo = Number(progresoMasivo?.porcentaje ?? 0);
    const masivoEnCurso = progresoMasivo?.estado === "PENDIENTE" || progresoMasivo?.estado === "EN_PROCESO";

    const idUltimaReplicacion = Number(ultima?.idEjecucion);

    const cuentaOptions = useMemo(() => {
        const options = cuentas.map((item) => ({
          value: String(item.id),
          label: `${item.cuenta?.trim()} - ${item.nombreCuenta?.trim()}`,
          data: item,
        }));

        if (cuentaInicial?.id && !options.some((item) => item.value === String(cuentaInicial.id))) {
          return [
              {
                value: String(cuentaInicial.id),
                label: `${cuentaInicial.cuenta?.trim()} - ${cuentaInicial.nombreCuenta?.trim()}`,
                data: cuentaInicial,
              },
              ...options,
          ];
        }

        return options;
    }, [cuentas, cuentaInicial]);

    const historialList = Array.isArray(historial)? historial: [];
    const porcentaje = Number(progreso?.porcentaje?? 0);
    const enCurso = progreso?.estado === "PENDIENTE" || progreso?.estado === "EN_PROCESO";

    const handleVerDetalle = async () => {
      if (!idUltimaReplicacion) return;

      if (vistaDetalle === "detalle") {
        setVistaDetalle(null);
        setDetalle([]);
        return;
      }

      const response = await getDetalleReplicacion(idUltimaReplicacion);
      setDetalle(normalizarLista(response));
      setErrores([]);
      setVistaDetalle("detalle");
    };

    const handleVerErrores = async () => {
      if (!idUltimaReplicacion) return;

      if (vistaDetalle === "errores") {
        setVistaDetalle(null);
        setErrores([]);
        return;
      }

      const response = await getErroresReplicacion(idUltimaReplicacion);
      setErrores(normalizarLista(response));
      setDetalle([]);
      setVistaDetalle("errores");
    };

    const stopPolling = useCallback(() => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
    }, []);

    const getData = (response: any) => response?.data?.data?? response?.data?? response;

    const normalizarLista = (response: any) => {
        const data = getData(response);
        if (Array.isArray(data)) return data;
        if (Array.isArray(data?.items)) return data.items;
        if (Array.isArray(data?.content)) return data.content;
        if (Array.isArray(data?.lista)) return data.lista;
        if (Array.isArray(data?.historial)) return data.historial;
        if (Array.isArray(data?.replicaciones)) return data.replicaciones;
        if (Array.isArray(data?.detalle)) return data.detalle;
        if (Array.isArray(data?.errores)) return data.errores;

        return [];
    };

    const normalizarReplicacion = (row: any) => ({
      idEjecucion: row?.idEjecucion ?? row?.idReplicacion ?? row?.id ?? row?.idTarea,
      fecha: row?.fecha ?? row?.fechaEjecucion ?? row?.fechaRegistro ?? "-",
      cantidadPatrimonios: row?.cantidadPatrimonios ?? row?.totalPatrimonios ?? row?.totalObjetivo ?? row?.total ?? 0,
      ok: row?.ok ?? row?.totalOk ?? row?.correctas ?? row?.completados ?? 0,
      error: row?.error ?? row?.totalError ?? row?.errores ?? row?.fallidos ?? 0,
      omitidos: row?.omitidos ?? row?.totalOmitidos ?? 0,
      usuario: row?.usuario ?? row?.usuarioCreacion ?? row?.createdBy ?? "-",
      estado: row?.estado ?? row?.status ?? "-",
    });

    const cargarResumen = async (id: number) => {
        const [ ultimaResponse, historialResponse ] = await Promise.all([
            getUltimaReplicacionCuentaMaestra(id),
            getHistorialReplicacionesCuentaMaestra(id),
        ]);

        const ultimaData = getData(ultimaResponse);

        setUltima(ultimaData ? normalizarReplicacion(ultimaData) : null);
        setHistorial(normalizarLista(historialResponse).map(normalizarReplicacion));
    };

    const consultarProgreso = async (idEjecucion: number) => {
        const response = await getProgresoReplicacionById(idEjecucion);
        const data = response.data;

        setProgreso(data);

        if (data?.estado === "COMPLETADO" || data?.estado === "ERROR") {
            stopPolling();
            if (cuentaMaestraId) {
                await cargarResumen(cuentaMaestraId);
            }
        }
    };

    const iniciarPolling = (idEjecucion: number) => {
        stopPolling();
        consultarProgreso(idEjecucion);
        pollingRef.current = setInterval(() => {
            consultarProgreso(idEjecucion);
        }, POLLING_INTERVAL);
    };

    useEffect(() => {
        if (!open) {
          stopPolling();
          return;
        }

        const fetchCuentas = async () => {
            setLoadignCuentas(true);

            try {
                const response = await getCuentasMaestrasList({
                    page: 1,
                    size: 100,
                    estado: "A"
                });
                setCuentas(response.data?.items?? []);
            } finally {
                setLoadignCuentas(false);
            }
        };
        fetchCuentas();
    }, [ open, stopPolling ]);

    const cuentaMasivaById = useMemo(() => {
      return new Map(
        cuentasIniciales.map((cuenta) => [cuenta.id, cuenta])
      );
    }, [cuentasIniciales]);

    useEffect(() => {
        if (!cuentaMaestraId) {
            return;
        }
        cargarResumen(cuentaMaestraId);
    }, [ cuentaMaestraId ]);

    useEffect(() => {
        return () => stopPolling();
    }, [ stopPolling ]);

    useEffect(() => {
        if (!open) return;

        if (cuentaInicial?.id) {
          setValue("cuentaMaestra", String(cuentaInicial.id));
        }
    }, [open, cuentaInicial, setValue]);    

    const handleReplicar = async () => {

      if (!cuentaMaestraId) {
        return;
      }

      setLoadingReplicar(true);

      try {
        const response = await iniciarReplicacion(cuentaMaestraId);
        const idEjecucion = response.data?.idTarea;

        showCustomToast({
          titulo: "REPLICACION",
          mensaje: "Replicacion iniciada correctamente",
          tipo: "success",
        });

        iniciarPolling(idEjecucion);
      } finally {
        setLoadingReplicar(false);
      }
    };

    const handleVerHistorial = async () => {
        if (!cuentaMaestraId) {
            return;
        }

        setLoadingHistorial(true);
        try {
            await cargarResumen(cuentaMaestraId);
        } finally {
            setLoadingHistorial(false);
        }
    };

    const handleDescargarReporte = () => {
      if (!idUltimaReplicacion) {
        return;
      }

      descargarReporteReplicacion(idUltimaReplicacion);
    }

    const limpiarModal = () => {
      reset();
      setUltima(null);
      setProgreso(null);
      setHistorial([]);
      setDetalle([]);
      setErrores([]);
      setVistaDetalle(null);
      setIdLoteMasivo(null);
      setProgresoMasivo(null);
      setDetalleMasivo([]);
      setPaginationDetalleMasivo(null);
      setDetallePatrimonioMasivo([]);
      setPaginationPatrimonioMasivo(null);
      setIdEjecucionDetalleMasivo(null);
    };

    const handleClose = () => {
      stopPolling();
      limpiarModal();
      onClose();
    };

    useEffect(() => {
      if (!open) {
        stopPolling();
        limpiarModal();
      }
    }, [open, stopPolling]);

    const consultarProgresoMasivo = async (idLote: number) => {
      const response = await getProgresoReplicacionMasiva(idLote);
      const data = response.data;

      setProgresoMasivo(data);

      const finalizado =
        data.estado === "FINALIZADO" ||
        data.estado === "ERROR";

      if (finalizado) {
        stopPolling();
        cargarDetalleMasivo(idLote);
      }
    };

    const iniciarPollingMasivo = (idLote: number) => {
      stopPolling();
      consultarProgresoMasivo(idLote);

      pollingRef.current = setInterval(() => {
        consultarProgresoMasivo(idLote);
      }, POLLING_INTERVAL);
    };

    const cargarDetalleMasivo = async (idLote: number, page = 0) => {
    setLoadingDetalleMasivo(true);

    try {
      const response = await getDetalleReplicacionMasiva(idLote, {
        page,
        size: 20,
      });

      setDetalleMasivo(response.data?.items ?? []);
      setPaginationDetalleMasivo(response.data?.pagination ?? null);
    } finally {
      setLoadingDetalleMasivo(false);
    }
  };

  const cargarDetallePatrimonioMasivo = async (idEjecucion: number, page = 0) => {
    const response = await getDetalleReplicacion(idEjecucion, {
      page,
      size: 20,
    });

    const data = response.data;

    setIdEjecucionDetalleMasivo(idEjecucion);
    setDetallePatrimonioMasivo(Array.isArray(data?.items) ? data.items : normalizarLista(response));
    setPaginationPatrimonioMasivo(data?.pagination ?? null);
  };


    return (
        <CustomModal open={open} onClose={handleClose} width="1180px">
          <div className="flex w-full flex-col gap-5 px-2 py-4">
            <h3 className="text-xl font-semibold text-blue-400">Replicación</h3>
            {modoMasivo ? (
              <section className="rounded-lg border border-[#E7E8EB] p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base font-semibold text-blue-400">
                      Replicación masiva
                    </h4>
                    <p className="text-sm text-gray-600">
                      {cuentasIniciales.length} cuenta(s) seleccionada(s)
                    </p>
                  </div>

                  <button
                    type="button"
                    className="h-12 w-[220px] btn-blue"
                    disabled={loadingReplicar || masivoEnCurso}
                    onClick={handleReplicar}
                  >
                    Replicar
                  </button>
                </div>
                
                {progresoMasivo && (
                  <div className="mb-5 rounded-lg border border-blue-100 bg-white p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-blue-400">
                          Lote {idLoteMasivo ?? progresoMasivo.idLote}
                        </p>
                        <p className="text-xs text-gray-600">
                          {progresoMasivo.totalProcesado} de {progresoMasivo.totalEncolado} procesadas
                        </p>
                      </div>

                      <span className="text-lg font-semibold text-blue-400">
                        {porcentajeMasivo.toFixed(2)}%
                      </span>
                    </div>

                    <LinearProgress
                      variant="determinate"
                      value={Math.min(porcentajeMasivo, 100)}
                    />

                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600 md:grid-cols-5">
                      <ResumenCard label="Solicitadas" value={progresoMasivo.totalSolicitado} />
                      <ResumenCard label="Encoladas" value={progresoMasivo.totalEncolado} />
                      <ResumenCard label="OK" value={progresoMasivo.totalOk} />
                      <ResumenCard label="Errores" value={progresoMasivo.totalError} />
                      <ResumenCard label="Omitidas" value={progresoMasivo.totalOmitido} />
                    </div>

                    {progresoMasivo.mensajeError && (
                      <p className="mt-3 text-sm text-red-500">
                        {progresoMasivo.mensajeError}
                      </p>
                    )}
                  </div>
                )}

                {progresoMasivo?.estado === "FINALIZADO" && (
                  <section className="mt-5 rounded-lg border border-[#E7E8EB] p-4">
                    <h4 className="mb-3 text-base font-semibold text-blue-400">
                      Detalle del lote
                    </h4>

                    <CustomTableContainer data={detalleMasivo}>
                      <CustomTableHead>
                        <TableRow>
                          <CustomTableCell align="center">Cuenta</CustomTableCell>
                          <CustomTableCell align="center">Nombre</CustomTableCell>
                          <CustomTableCell align="center">Patrimonio</CustomTableCell>
                          <CustomTableCell align="center">Estado</CustomTableCell>
                          <CustomTableCell align="center">Mensaje</CustomTableCell>
                        </TableRow>
                      </CustomTableHead>

                      <CustomTableBody>
                        {detalleMasivo.map((row) => {
                          const cuenta = cuentaMasivaById.get(row.idCuentaMaestra);

                          return (
                            <TableRow key={row.idDetalle}>
                              <CustomTableCell align="center">
                                {cuenta?.cuenta ?? row.idCuentaMaestra}
                              </CustomTableCell>

                              <CustomTableCell align="center">
                                {cuenta?.nombreCuenta ?? "-"}
                              </CustomTableCell>

                              <CustomTableCell align="center">
                                {row.patrimonio ?? "-"}
                              </CustomTableCell>

                              <CustomTableCell align="center">
                                {row.estado ?? "-"}
                              </CustomTableCell>

                              <CustomTableCell align="center">
                                {row.mensaje ?? "-"}
                              </CustomTableCell>
                            </TableRow>
                          );
                        })}
                      </CustomTableBody>
                    </CustomTableContainer>

                    {paginationDetalleMasivo && paginationDetalleMasivo.totalPages > 1 && (
                        <div className="mt-3 flex justify-end gap-2">
                          <CustomButton
                            variant="outline"
                            disabled={paginationDetalleMasivo.page <= 0 || loadingDetalleMasivo}
                            onClick={() => cargarDetalleMasivo(progresoMasivo.idLote, paginationDetalleMasivo.page - 1)}
                          >
                            Anterior
                          </CustomButton>
                          <CustomButton
                            variant="outline"
                            disabled={paginationDetalleMasivo.page >= paginationDetalleMasivo.totalPages - 1 || loadingDetalleMasivo}
                            onClick={() => cargarDetalleMasivo(progresoMasivo.idLote, paginationDetalleMasivo.page + 1)}
                          >
                            Siguiente
                          </CustomButton>
                        </div>
                      )}
                  </section>
                )}

                {idEjecucionDetalleMasivo && (
                  <section className="mt-5 rounded-lg border border-[#E7E8EB] p-4">
                    <h4 className="mb-3 text-base font-semibold text-blue-400">
                      Detalle por patrimonio - ejecución {idEjecucionDetalleMasivo}
                    </h4>

                    <CustomTableContainer data={detallePatrimonioMasivo}>
                      <CustomTableHead>
                        <TableRow>
                          <CustomTableCell align="center">Patrimonio</CustomTableCell>
                          <CustomTableCell align="center">Estado</CustomTableCell>
                          <CustomTableCell align="center">Mensaje</CustomTableCell>
                        </TableRow>
                      </CustomTableHead>

                      <CustomTableBody>
                        {detallePatrimonioMasivo.map((row, index) => (
                          <TableRow key={row.idDetalle ?? row.idPatrimonio ?? index}>
                            <CustomTableCell align="center">
                              {row.patrimonio ?? row.codigoPatrimonio ?? row.nombrePatrimonio ?? "-"}
                            </CustomTableCell>
                            <CustomTableCell align="center">
                              {row.estado ?? row.status ?? "-"}
                            </CustomTableCell>
                            <CustomTableCell align="center">
                              {row.mensaje ?? row.descripcion ?? "-"}
                            </CustomTableCell>
                          </TableRow>
                        ))}
                      </CustomTableBody>
                    </CustomTableContainer>
                  </section>
                )}

                <CustomTableContainer data={cuentasVisibles}>
                  <CustomTableHead>
                    <TableRow>
                      <CustomTableCell align="center">Cuenta</CustomTableCell>
                      <CustomTableCell align="center">Nombre</CustomTableCell>
                    </TableRow>
                  </CustomTableHead>

                  <CustomTableBody>
                    {cuentasVisibles.map((cuenta) => (
                      <TableRow key={cuenta.id}>
                        <CustomTableCell align="center">{cuenta.cuenta}</CustomTableCell>
                        <CustomTableCell align="center">{cuenta.nombreCuenta}</CustomTableCell>
                      </TableRow>
                    ))}
                  </CustomTableBody>
                </CustomTableContainer>

                {cuentasOcultas > 0 && (
                  <p className="mt-3 text-xs text-gray-500">
                    Se muestran 20 cuentas. Hay {cuentasOcultas} cuenta(s) adicionales seleccionadas.
                  </p>
                )}
              </section>
            ) : (
              <div className="grid grid-cols-12 gap-4 items-end">       
                <div className="col-span-12 lg:col-span-7">             
                  <CustomSearchInput
                    name="cuentaMaestra"
                    label="Cuenta aprobada"                             
                    control={control}   
                    width="100%"    
                    options={cuentaOptions}                             
                    loading={loadingCuentas}                            
                    placeholder="Seleccione una cuenta aprobada"        
                    variant="secondary" 
                  />                
                </div>              

                <div className="col-span-12 lg:col-span-3">             
                  <button           
                    type="button"   
                    className="w-full h-12 btn-blue"                    
                    disabled={!cuentaMaestraId || loadingReplicar}      
                    onClick={handleReplicar}                            
                  >                 
                    Replicar        
                  </button>         
                </div>

                <div className="col-span-12 lg:col-span-2">             
                  <button           
                    type="button"   
                    className="w-full h-12 btn-white-blue"              
                    disabled={!cuentaMaestraId || loadingHistorial}     
                    onClick={handleVerHistorial}                        
                  >                 
                    Historial       
                  </button>
                </div>              
              </div>
            )}
            
            {!modoMasivo && (
              <>
                <section className="rounded-lg border border-[#E7E8EB] p-4">        
                  <h4 className="mb-3 text-base font-semibold text-blue-400">       
                    Última replicación
                  </h4>               

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600">           
                    <span>                 
                      <strong className="font-semibold text-blue-400">Fecha:</strong>{" "}                      
                      <small>{ultima?.fecha ?? "-"}</small>           
                    </span>                
                    <span>-</span>         
                    <span>                 
                      <strong className="font-semibold text-blue-400">Patrimonios:</strong>{" "}                
                      {ultima?.cantidadPatrimonios ?? 0}    
                    </span>                
                    <span>-</span>
                    <span>                 
                      <strong className="font-semibold text-blue-400">Usuario:</strong>{" "}                    
                      {ultima?.usuario ?? "-"}         
                    </span>                
                    <span>-</span>         
                    <span>                 
                      <strong className="font-semibold text-blue-400">Estado:</strong>{" "}                     
                      {ultima?.estado ?? "-"}          
                    </span>                
                  </div>                   

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-600">      
                    <span>                 
                      <strong className="font-semibold text-blue-400">Correctas:</strong>{" "}                  
                      {ultima?.ok ?? 0}    
                    </span>                
                    <span>-</span>
                    <span>                 
                      <strong className="font-semibold text-blue-400">Errores:</strong>{" "}                    
                      {ultima?.error ?? 0} 
                    </span>                
                    <span>-</span>         
                    <span>                 
                      <strong className="font-semibold text-blue-400">Omitidos:</strong>{" "}                   
                      {ultima?.omitidos ?? 0}          
                    </span>                
                  </div>              

                  <div className="mt-4 flex flex-wrap justify-end gap-3"> 
                    <CustomButton variant="outline" disabled={!idUltimaReplicacion} onClick={handleVerDetalle}>
                      {vistaDetalle === "detalle" ? "Ocultar detalle" : "Ver detalle por patrimonio"}
                    </CustomButton>

                    <CustomButton variant="outline" disabled={!idUltimaReplicacion} onClick={handleVerErrores}>
                      {vistaDetalle === "errores" ? "Ocultar errores" : "Ver errores"}
                    </CustomButton>
                    <CustomButton disabled={!cuentaMaestraId} onClick={handleDescargarReporte}>
                      Descargar reporte   
                    </CustomButton>   
                  </div>              
                </section>
                
                {vistaDetalle === "detalle" && (
                  <section>
                    <h4 className="mb-3 text-base font-semibold text-blue-400">
                      Detalle por patrimonio
                    </h4>
                    
                    <CustomTableContainer data={detalle}>
                      <CustomTableHead>
                        <TableRow>
                          <CustomTableCell align="center">Patrimonio</CustomTableCell>
                          <CustomTableCell align="center">Estado</CustomTableCell>
                          <CustomTableCell align="center">Mensaje</CustomTableCell>
                        </TableRow>
                      </CustomTableHead>

                      <CustomTableBody>
                        {detalle.map((row, index) => (
                          <TableRow key={row.idDetalle ?? row.idPatrimonio ?? index}>
                            <CustomTableCell align="center">
                              {row.patrimonio ?? row.codigoPatrimonio ?? row.nombrePatrimonio ?? "-"}
                            </CustomTableCell>
                            <CustomTableCell align="center">
                              {row.estado ?? row.status ?? "-"}
                            </CustomTableCell>
                            <CustomTableCell align="center">
                              {row.mensaje ?? row.descripcion ?? "-"}
                            </CustomTableCell>
                          </TableRow>
                        ))}
                      </CustomTableBody>
                    </CustomTableContainer>
                  </section>
                )}

                {vistaDetalle === "errores" && (
                  <section>
                    <h4 className="mb-3 text-base font-semibold text-blue-400">
                      Errores
                    </h4>

                    <CustomTableContainer data={errores}>
                      <CustomTableHead>
                        <TableRow>
                          <CustomTableCell align="center">Patrimonio</CustomTableCell>
                          <CustomTableCell align="center">Error</CustomTableCell>
                        </TableRow>
                      </CustomTableHead>

                      <CustomTableBody>
                        {errores.map((row, index) => (
                          <TableRow key={row.idError ?? index}>
                            <CustomTableCell align="center">
                              {row.patrimonio ?? row.codigoPatrimonio ?? "-"}
                            </CustomTableCell>
                            <CustomTableCell align="center">
                              {row.error ?? row.mensaje ?? row.descripcion ?? String(row)}
                            </CustomTableCell>
                          </TableRow>
                        ))}
                      </CustomTableBody>
                    </CustomTableContainer>
                  </section>
                )}

                {progreso && (        
                  <section className="rounded-lg border border-[#E7E8EB] p-4">      
                    <div className="mb-3 flex items-center justify-between">        
                      <h4 className="text-base font-semibold text-blue-400">        
                        Replicación en curso                              
                      </h4>           
                      <span className="text-lg font-semibold text-blue-400">        
                        {porcentaje}% 
                      </span>         
                    </div>            

                    <LinearProgress
                      variant="determinate"
                      value={Math.min(porcentaje, 100)}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: "#E7E8EB",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 5,
                          backgroundColor: porcentaje >= 100 ? "#22C55E" : "#14205B",
                        },
                      }}
                    />

                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">    
                      <ResumenCard label="Patrimonio actual" value={progreso?.patrimonioActual ?? "-"} />                            
                      <ResumenCard label="OK" value={progreso?.ok ?? progreso?.completados ?? 0} />  
                      <ResumenCard label="Error" value={progreso?.error ?? progreso?.fallidos ?? 0} />                               
                      <ResumenCard label="Omitidos" value={progreso?.omitidos ?? 0} />                           
                    </div>                
          
                    {enCurso && (         
                      <div className="mt-4 flex justify-end">             
                        <CustomButton variant="outline" onClick={handleClose}>      
                          Cerrar y continuar en segundo plano             
                        </CustomButton>   
                      </div>              
                    )}                    
                  </section>              
                )}                        
    
                <section>                 
                  <h4 className="mb-3 text-base font-semibold text-blue-400">       
                    Historial de replicaciones                            
                  </h4>                   
          
                  <CustomTableContainer data={historialList}>             
                    <CustomTableHead>     
                      <TableRow>          
                        <CustomTableCell align="center">Fecha</CustomTableCell>     
                        <CustomTableCell align="center">OK</CustomTableCell>        
                        <CustomTableCell align="center">Error</CustomTableCell>     
                        <CustomTableCell align="center">Omitidos</CustomTableCell>  
                        <CustomTableCell align="center">Usuario</CustomTableCell>   
                        <CustomTableCell align="center">Estado</CustomTableCell>    
                      </TableRow>         
                    </CustomTableHead>    
          
                    <CustomTableBody>     
                      {historialList.map((row) => (                       
                        <TableRow key={row.idEjecucion}>                  
                          <CustomTableCell align="center">{row.fecha}</CustomTableCell>                          
                          <CustomTableCell align="center">{row.ok}</CustomTableCell>
                          <CustomTableCell align="center">{row.error}</CustomTableCell>                          
                          <CustomTableCell align="center">{row.omitidos}</CustomTableCell>                       
                          <CustomTableCell align="center">{row.usuario}</CustomTableCell>                        
                          <CustomTableCell align="center">{row.estado}</CustomTableCell>                         
                        </TableRow>       
                      ))}                 
                    </CustomTableBody>    
                  </CustomTableContainer> 
                </section>
              </>                
            )}
            <div className="flex justify-end">                        
              <CustomButton variant="outline" onClick={handleClose}>  
                Cerrar                
              </CustomButton>         
            </div>                    
          </div>                      
        </CustomModal>
      );
}

const ResumenCard = ({ label, value }: { label: string; value: string | number }) => (        
  <div className="rounded-lg border border-blue-100 bg-white px-4 py-3 shadow-sm">            
    <p className="text-xs font-medium text-gray-500">{label}</p>   
    <p className="mt-1 text-sm font-semibold text-blue-400">{value}</p>                       
  </div>                 
); 