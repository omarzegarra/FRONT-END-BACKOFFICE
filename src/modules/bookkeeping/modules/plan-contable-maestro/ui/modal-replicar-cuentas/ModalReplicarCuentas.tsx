import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalReplicarCuentas } from "./useModalReplicarCuentas";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { useState } from "react";
import { LinearProgress, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";

interface IOption {
    label: string;
    value: string;
}

interface ICuentaSeleccionada {
    id: number;
    cuenta: string;
    nombreCuenta: string;
    estado: string;
}

interface IModalReplicarCuentasProps {
    onClose?: () => void;
    open?: boolean;
    cuentasSeleccionadas?: ICuentaSeleccionada[];
    cantCuentas: string;
    patrimonioList?: IOption[];
    cuentasList?: IOption[];
}

export const ModalReplicarCuentas = ({
    open,
    onClose,
    cuentasSeleccionadas = [],
    cantCuentas,
    patrimonioList = [],
    cuentasList = [],
}: IModalReplicarCuentasProps) => {
    const [acordeonAbierto, setAcordeonAbierto] = useState(false);

    const [filtroEstado, setFiltroEstado] = useState<"FINALIZADO" | "ERROR" | "OMITIDO" | null>(null);

    

    const {
        handleSubmit,
        control,
        confirmationModal,
        patrimoniosDestino,
        patrimoniosFiltrados,
        selectedPatrimonios,
        patrimoniosSeleccionados,
        allSelected,
        isIndeterminate,
        searchPatrimonio,
        handleSearchPatrimonio,
        handleTogglePatrimonio,
        handleToggleAllPatrimonios,
        handleCancel,
        isReplicando,
        handleConfirmReplicar,
        idLote,
        progreso,
        porcentaje,
        enCurso,
        finalizado,
        detalle,
        loadingDetalle,
        handleCerrar,
        cargarDetalle
    } = useModalReplicarCuentas(
        onClose,
        open,
        cuentasSeleccionadas,
        cantCuentas,
        patrimonioList,
        cuentasList
    );

    const detalleFiltrado = filtroEstado
        ? detalle.filter((row) => row.estado === filtroEstado)
        : detalle;

    const handleFiltroCard = (estado: "FINALIZADO" | "ERROR" | "OMITIDO") => {
        const nuevoFiltro = filtroEstado === estado ? null : estado;
        setFiltroEstado(nuevoFiltro);
        if (idLote) {
            cargarDetalle(idLote, nuevoFiltro ?? undefined);
        }
    };

    const confirmationContent = `Se replicarán ${cantCuentas} cuenta(s) a ${selectedPatrimonios.length} patrimonio(s) destino.`;

    if (progreso) {
        return (
            <CustomModal width="1000px" open={open} onClose={handleCerrar}>
                <div className="flex flex-col gap-5 px-2 py-2">

                    <div className="flex flex-col gap-1 pr-8">
                        <h3 className="text-xl font-semibold text-blue-400 lg:text-3xl">
                            Replicar Cuentas
                        </h3>
                        {idLote && (
                            <p className="text-sm text-blue-500">
                                Lote #{idLote}
                            </p>
                        )}
                    </div>

                    <section className="rounded-lg border border-[#E7E8EB] p-5">
                        <div className="mb-3 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-blue-400">
                                    {enCurso ? "Replicación en curso..." : "Replicación finalizada"}
                                </p>
                                <p className="text-xs text-blue-500">
                                    {progreso.totalProcesado} de {progreso.totalEncolado} procesadas
                                </p>
                            </div>
                            <span className="text-lg font-semibold text-blue-400">
                                {porcentaje.toFixed(1)}%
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
                                    backgroundColor:
                                        progreso.estado === "ERROR"
                                            ? "#EF4444"
                                            : porcentaje >= 100
                                            ? "#22C55E"
                                            : "#14205B",
                                },
                            }}
                        />

                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                            <ResumenCard label="Solicitadas" value={progreso.totalSolicitado} />
                            <ResumenCard label="Encoladas"   value={progreso.totalEncolado} />
                            <ResumenCard
                                label="OK"
                                value={progreso.totalOk}
                                color="green"
                                active={filtroEstado === "FINALIZADO"}
                                onClick={() => handleFiltroCard("FINALIZADO")}
                            />
                            <ResumenCard
                                label="Errores"
                                value={progreso.totalError}
                                color="red"
                                active={filtroEstado === "ERROR"}
                                onClick={() => handleFiltroCard("ERROR")}
                            />
                            <ResumenCard
                                label="Omitidas"
                                value={progreso.totalOmitido}
                                active={filtroEstado === "OMITIDO"}
                                onClick={() => handleFiltroCard("OMITIDO")}
                            />
                        </div>

                        {progreso.mensajeError && (
                            <p className="mt-3 text-sm text-red-500">
                                {progreso.mensajeError}
                            </p>
                        )}
                    </section>

                    {finalizado && (
                        <section className="rounded-lg border border-[#E7E8EB] p-4">
                            <h4 className="mb-3 text-base font-semibold text-blue-400">
                                Detalle de replicación
                            </h4>

                            {loadingDetalle ? (
                                <div className="py-6 text-center text-sm text-blue-500">
                                    Cargando detalle...
                                </div>
                            ) : (
                                <div className="max-h-[280px] overflow-y-auto">
                                    <CustomTableContainer data={detalleFiltrado}>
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
                                            {detalleFiltrado.map((row) => (
                                                <TableRow key={row.idDetalle}>
                                                    <CustomTableCell align="center">
                                                        {row.cuenta ?? "-"}
                                                    </CustomTableCell>
                                                    <CustomTableCell align="center">
                                                        {row.nombreCuenta ?? "-"}
                                                    </CustomTableCell>
                                                    <CustomTableCell align="center">
                                                        {row.nombrePatrimonio
                                                            ? `${row.patrimonio} - ${row.nombrePatrimonio}`
                                                            : row.patrimonio ?? "-"}
                                                    </CustomTableCell>
                                                    <CustomTableCell align="center">
                                                        <span className={
                                                            row.estado === "FINALIZADO"
                                                                ? "text-green-600 font-semibold"
                                                                : row.estado === "ERROR"
                                                                ? "text-red-500 font-semibold"
                                                                : "text-blue-400"
                                                        }>
                                                            {row.estado ?? "-"}
                                                        </span>
                                                    </CustomTableCell>
                                                    <CustomTableCell align="center">
                                                        {row.mensaje ?? "-"}
                                                    </CustomTableCell>
                                                </TableRow>
                                            ))}
                                        </CustomTableBody>
                                    </CustomTableContainer>
                                </div>
                            )}
                        </section>
                    )}

                    <div className="flex justify-end gap-3">
                        {enCurso && (
                            <CustomButton variant="outline" onClick={handleCerrar}>
                                Cerrar y continuar en segundo plano
                            </CustomButton>
                        )}
                        {finalizado && (
                            <CustomButton onClick={handleCerrar}>
                                Cerrar
                            </CustomButton>
                        )}
                    </div>
                </div>
            </CustomModal>
        );
    }

    return (
        <CustomModal width="1000px" open={open} onClose={onClose}>
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 px-2 py-2 text-blue-400"
            >
                <div className="flex flex-col gap-1 pr-8">
                    <h3 className="text-xl font-semibold text-blue-400 lg:text-3xl">
                        Replicar Cuentas
                    </h3>
                    <p className="text-sm font-medium text-blue-500">
                        Cantidad de cuentas: {cantCuentas}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(240px,320px)_1fr]">

                    <section className="rounded-lg bg-white p-4">
                        <p className="mb-3 text-sm font-semibold text-blue-400">
                            Cuentas seleccionadas
                        </p>

                        <button
                            type="button"
                            onClick={() => setAcordeonAbierto((prev) => !prev)}
                            className="w-full rounded-md border border-[#E7E8EB] bg-white p-4 text-left transition-colors hover:bg-blue-50"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-400 text-xs font-bold text-white">
                                        {cuentasSeleccionadas.length}
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-blue-400">
                                            Cuentas seleccionadas
                                        </p>
                                        <p className="text-xs text-blue-500">
                                            {cuentasSeleccionadas.length === 1
                                                ? "1 cuenta"
                                                : `${cuentasSeleccionadas.length} cuentas`}
                                        </p>
                                    </div>
                                </div>
                                <svg
                                    className={`h-5 w-5 text-blue-400 transition-transform duration-200 ${
                                        acordeonAbierto ? "rotate-180" : ""
                                    }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </button>

                        {acordeonAbierto && (
                            <div className="mt-2 flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
                                {cuentasSeleccionadas.length === 0 ? (
                                    <div className="py-6 text-center text-sm text-blue-500">
                                        Sin cuentas seleccionadas
                                    </div>
                                ) : (
                                    cuentasSeleccionadas.map((cuenta) => (
                                        <div
                                            key={cuenta.id}
                                            className="rounded-md border border-[#E7E8EB] bg-white px-4 py-3"
                                        >
                                            <p className="text-sm font-semibold text-blue-400">
                                                {cuenta.cuenta ?? "-"}
                                            </p>
                                            <p className="mt-0.5 text-xs text-blue-500">
                                                {cuenta.nombreCuenta ?? "-"}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </section>

                    <section className="flex min-h-[360px] flex-col rounded-lg p-4">
                        <div className="mb-4 flex flex-col gap-3">
                            <CustomSearchInput
                                name="patrimonioBusqueda"
                                label="Patrimonios destino"
                                control={control}
                                width="100%"
                                options={
                                    searchPatrimonio.length >= 2
                                        ? patrimoniosFiltrados
                                        : patrimoniosDestino
                                }
                                onSearch={handleSearchPatrimonio}
                                placeholder="Buscar patrimonio"
                                variant="secondary"
                            />
                            <div className="text-sm font-semibold text-blue-400">
                                {selectedPatrimonios.length} seleccionados
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-lg border border-[#E7E8EB]">
                            <div className="grid grid-cols-[64px_1fr] bg-blue-50 text-sm font-semibold text-blue-400">
                                <div className="flex h-12 items-center justify-center">
                                    <CustomCheckbox
                                        checked={allSelected}
                                        indeterminate={isIndeterminate}
                                        onChange={handleToggleAllPatrimonios}
                                        disabled={patrimoniosDestino.length === 0}
                                    />
                                </div>
                                <div className="flex h-12 items-center px-4">
                                    Patrimonio
                                </div>
                            </div>

                            <div className="max-h-[280px] overflow-y-auto">
                                {patrimoniosFiltrados.length === 0 ? (
                                    <div className="px-4 py-8 text-center text-sm text-blue-500">
                                        Sin patrimonios disponibles
                                    </div>
                                ) : (
                                    patrimoniosFiltrados.map((patrimonio) => (
                                        <div
                                            key={patrimonio.value}
                                            onClick={() => handleTogglePatrimonio(patrimonio.value)}
                                            className="grid grid-cols-[64px_1fr] cursor-pointer border-t border-[#E7E8EB] bg-white text-sm text-blue-400 hover:bg-blue-50 transition-colors"
                                        >
                                            <div className="flex h-12 items-center justify-center">
                                                <CustomCheckbox
                                                    checked={patrimoniosSeleccionados.includes(
                                                        patrimonio.value
                                                    )}
                                                    onChange={() => {}
                                                        // handleTogglePatrimonio(patrimonio.value)
                                                    }
                                                />
                                            </div>
                                            <div className="flex min-w-0 items-center px-4">
                                                <span className="truncate">{patrimonio.label}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </section>
                </div>

                <div className="grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-6">
                    <CustomButton type="button" variant="outline" onClick={handleCancel}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={selectedPatrimonios.length === 0}
                    >
                        Replicar
                    </CustomButton>
                </div>
            </form>

            <CustomModalConfirmation
                open={confirmationModal.open}
                onClose={confirmationModal.closeModal}
                onConfirm={handleConfirmReplicar}
                title="Confirmar réplica"
                content={confirmationContent}
                question="¿Desea continuar con la réplica de las cuentas?"
                labelPrimary={isReplicando ? "Replicando..." : "Confirmar"}
                labelSecundary="Cancelar"
            />

        </CustomModal>
    );
};

const ResumenCard = ({
      label,
      value,
      color,
      active,
      onClick,
  }: {
      label: string;
      value: string | number;
      color?: "green" | "red";
      active?: boolean;
      onClick?: () => void;
  }) => (
      <div
          onClick={onClick}
          className={`rounded-lg border px-4 py-3 shadow-sm transition-colors ${
              onClick ? "cursor-pointer hover:border-blue-300" : ""
          } ${active ? "border-blue-400 bg-blue-50" : "border-blue-100 bg-white"}`}
      >
          <p className="text-xs font-medium text-gray-500">{label}</p>
          <p className={`mt-1 text-sm font-semibold ${
              color === "green"
                  ? "text-green-600"
                  : color === "red"
                  ? "text-red-500"
                  : "text-blue-400"
          }`}>
              {value}
          </p>
      </div>
  );