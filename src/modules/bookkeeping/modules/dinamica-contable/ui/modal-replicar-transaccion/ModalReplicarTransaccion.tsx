import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalReplicarTransaccion } from "./useModalReplicarTransaccion";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { ModalResultadoReplicacionTransaccion } from "./ModalResultadoReplicacionTransaccion";

interface IOption {
    label: string;
    value: string;
}

interface IBalanceSummary {
    debeCount: number;
    haberCount: number;
    totalRules: number;
}

interface IModalReplicarTransaccionProps {
    onClose?: () => void;
    open?: boolean;
    transaccionSeleccionada?: string;
    patrimonioSeleccionado?: string;
    monedaSeleccionada?: string;
    patrimonioList?: IOption[];
    transaccionList?: IOption[];
    balanceSummary?: IBalanceSummary;
}

export const ModalReplicarTransaccion = ({
    open,
    onClose,
    transaccionSeleccionada,
    patrimonioSeleccionado,
    monedaSeleccionada,
    patrimonioList = [],
    transaccionList = [],
    balanceSummary,
}: IModalReplicarTransaccionProps) => {
    const {
        handleSubmit,
        control,
        confirmationModal,
        patrimonioOrigen,
        patrimoniosDestino,
        patrimoniosFiltrados,
        selectedPatrimonios,
        patrimoniosSeleccionados,
        allSelected,
        isIndeterminate,
        transaccionLabel,
        searchPatrimonio,
        handleSearchPatrimonio,
        handleTogglePatrimonio,
        handleToggleAllPatrimonios,
        handleCancel,

        isReplicando,
        handleConfirmReplicar,
        resultadoReplicacion,
        handleCloseResultado,
    } = useModalReplicarTransaccion(
        onClose,
        open,
        transaccionSeleccionada,
        patrimonioSeleccionado,
        monedaSeleccionada,
        patrimonioList,
        transaccionList
    );

    const debeCount = balanceSummary?.debeCount ?? 0;
    const haberCount = balanceSummary?.haberCount ?? 0;
    const totalRules = balanceSummary?.totalRules ?? debeCount + haberCount;

    const confirmationContent = [
        `Transacción: ${transaccionLabel}`,
        `Origen: ${patrimonioOrigen?.label ?? "-"}`,
        `Cuentas: ${debeCount} D / ${haberCount} H (${totalRules} reglas)`,
        `Patrimonios destino: ${selectedPatrimonios.map((patrimonio) => patrimonio.label).join(", ")}`,
    ].join("\n");

    return (
        <CustomModal width="980px" open={open} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-2 py-2 text-blue-400">
                <div className="flex flex-col gap-2 pr-8">
                    <h3 className="text-xl font-semibold text-blue-400 lg:text-3xl">
                        Replicar transacción
                    </h3>

                    <p className="text-sm font-medium text-blue-500">
                        {transaccionLabel}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="rounded-md bg-blue-50 px-3 py-2 text-blue-400">
                            {debeCount} cuentas D
                        </span>
                        <span className="rounded-md bg-blue-50 px-3 py-2 text-blue-400">
                            {haberCount} cuentas H
                        </span>
                        <span className="rounded-md bg-blue-50 px-3 py-2 text-blue-400">
                            {totalRules} reglas
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(240px,320px)_1fr]">
                    <section className="rounded-lg border border-[#E7E8EB] bg-[#F8FAFC] p-4">
                        <p className="mb-3 text-sm font-semibold text-blue-400">
                            Patrimonio seleccionado
                        </p>

                        <div className="rounded-md border border-[#E7E8EB] bg-white p-4">
                            <p className="text-sm font-semibold text-blue-400">
                                {patrimonioOrigen?.label ?? "-"}
                            </p>
                            <p className="mt-1 text-xs text-blue-500">
                                {patrimonioOrigen?.value ?? patrimonioSeleccionado ?? "-"}
                            </p>
                        </div>
                    </section>

                    <section className="flex min-h-[360px] flex-col rounded-lg border border-[#E7E8EB] p-4">
                        <div className="mb-4 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
                            <CustomSearchInput
                                name="patrimonioBusqueda"
                                label="Patrimonios destino"
                                control={control}
                                width="100%"
                                options={searchPatrimonio.length >= 2 ? patrimoniosFiltrados : patrimoniosDestino}
                                onSearch={handleSearchPatrimonio}
                                placeholder="Buscar patrimonio"
                                variant="secondary"
                            />

                            <div className="text-sm font-semibold text-blue-400 lg:pb-3">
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
                                            className="grid grid-cols-[64px_1fr] border-t border-[#E7E8EB] bg-white text-sm text-blue-400"
                                        >
                                            <div className="flex h-12 items-center justify-center">
                                                <CustomCheckbox
                                                    checked={patrimoniosSeleccionados.includes(patrimonio.value)}
                                                    onChange={() => handleTogglePatrimonio(patrimonio.value)}
                                                />
                                            </div>

                                            <div className="flex min-w-0 items-center px-4">
                                                <span className="truncate">
                                                    {patrimonio.label}
                                                </span>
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

                    <CustomButton type="submit" disabled={selectedPatrimonios.length === 0}>
                        Replicar
                    </CustomButton>
                </div>
            </form>

            <CustomModalConfirmation
                open={confirmationModal.open}
                onClose={confirmationModal.closeModal}
                onConfirm={handleConfirmReplicar}
                title="Confirmar réplica de transacción"
                content={confirmationContent}
                question="¿Desea continuar con la réplica de la transacción?"
                labelPrimary={isReplicando ? "Replicando..." : "Confirmar"}
                labelSecundary="Cancelar"
            />

            <ModalResultadoReplicacionTransaccion
                open={Boolean(resultadoReplicacion)}
                onClose={handleCloseResultado}
                message={resultadoReplicacion?.message}
                result={resultadoReplicacion?.data ?? null}
            />
        </CustomModal>
    );
};