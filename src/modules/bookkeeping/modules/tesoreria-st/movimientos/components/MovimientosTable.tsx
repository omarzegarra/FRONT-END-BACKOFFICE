import { ArrowPathIcon, PencilIcon } from "@heroicons/react/24/solid";
import { Movimiento } from "../interfaces/movimiento";
import { formatFecha } from "../utils/formatFecha";
import { formatMonto } from "../utils/formatMonto";
import { TrashIcon } from "@heroicons/react/24/outline";

interface Props {
    rows: Movimiento[];

    page: number;
    totalPages: number;
    totalElements: number;
    size: number;

    onNext: () => void;
    onPrev: () => void;
    onChangeSize: (size: number) => void;

    onEliminar: (row: Movimiento) => void;
    onEditar: (row: Movimiento) => void;
    onConvertir: (row: Movimiento) => void;
    loadingConvertir: number | null;
}

export const MovimientosTable: React.FC<Props> = ({
    rows,
    page,
    totalPages,
    totalElements,
    size,
    onNext,
    onPrev,
    onChangeSize,
    onEliminar,
    onEditar,
    onConvertir,
    loadingConvertir
}) => {

    const start = totalElements === 0 ? 0 : page * size + 1;
    const end = Math.min((page + 1) * size, totalElements);

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

            <table className="w-full text-sm">

                <thead className="bg-blue-50 text-gray-700">
                    <tr>
                        <th className="px-4 py-3 text-left">Banco</th>
                        <th className="px-4 py-3 text-left">Nro Cuenta</th>
                        <th className="px-4 py-3 text-left">Nro Referencia</th>
                        <th className="px-4 py-3 text-left">Fecha Movimiento</th>
                        <th className="px-4 py-3 text-left">Concepto</th>
                        <th className="px-4 py-3 text-right">Monto</th>
                        <th className="px-4 py-3 text-center">Macro</th>
                        <th className="px-4 py-3 text-center">Acciones</th>
                    </tr>
                </thead>

                <tbody>

                    {rows.map((r) => {
                        const monto = formatMonto(r);
                        const esDebito = monto < 0;

                        return (
                            <tr key={r.idMovimiento} className="border-b hover:bg-blue-50">

                                <td className="px-4 py-3">{r.nombreBanco}</td>
                                <td className="px-4 py-3">{r.nroCuenta}</td>
                                <td className="px-4 py-3">{r.nroReferencia || "-"}</td>
                                <td className="px-4 py-3">{formatFecha(r.fechaMovimiento)}</td>
                                <td className="px-4 py-3">{r.concepto}</td>

                                <td className={`px-4 py-3 text-right font-semibold ${esDebito ? "text-red-600" : "text-green-600"
                                    }`}>
                                    {monto.toLocaleString("es-PE", {
                                        minimumFractionDigits: 2
                                    })}
                                </td>
                                <td className="px-4 py-3">{r.nombreDocumento?.trim() || "-"}</td>

                                <td className="px-4 py-3 text-center">
                                    {r.origen === "MANUAL" && (
                                        <div className="flex justify-center gap-2">

                                            {/* EDITAR */}
                                            <button
                                                onClick={() => onEditar(r)}
                                                className="p-2 hover:bg-blue-600 hover:text-white rounded"
                                            >
                                                <PencilIcon className="w-5" />
                                            </button>

                                            {/* CONVERTIR */}
                                            <button
                                                onClick={() => onConvertir(r)}
                                                disabled={loadingConvertir === r.idMovimiento}
                                                className="p-2 hover:bg-yellow-500 hover:text-white rounded transition"
                                                title={
                                                    r.montoDebito > 0
                                                        ? "Pasar a crédito"
                                                        : "Pasar a débito"
                                                }
                                            >
                                                <ArrowPathIcon className={`w-5 ${loadingConvertir === r.idMovimiento
                                                        ? "animate-spin"
                                                        : ""
                                                    }`} />
                                            </button>

                                            {/* ELIMINAR */}
                                            <button
                                                onClick={() => onEliminar(r)}
                                                className="p-2 hover:bg-red-600 hover:text-white rounded"
                                            >
                                                <TrashIcon className="w-5" />
                                            </button>

                                        </div>
                                    )}
                                </td>

                            </tr>
                        );
                    })}

                </tbody>

            </table>

            {/* PAGINACIÓN */}
            <div className="flex justify-between items-center mt-4 px-4 py-3">

                <div className="flex items-center gap-2 text-sm">
                    Mostrar
                    <select
                        className="border rounded px-2 py-1"
                        value={size}
                        onChange={(e) => onChangeSize(Number(e.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>

                    de {totalElements} registros
                </div>

                <div className="flex gap-2">

                    <button
                        disabled={page === 0 || totalPages <= 1}
                        onClick={onPrev}
                        className="border rounded px-3 py-1 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        ‹
                    </button>

                    <button
                        disabled={page + 1 >= totalPages || totalPages <= 1}
                        onClick={onNext}
                        className="border rounded px-3 py-1 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        ›
                    </button>

                </div>

            </div>

        </div>
    );
};