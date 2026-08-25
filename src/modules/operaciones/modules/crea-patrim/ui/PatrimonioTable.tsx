'use client';

import { CircularProgress } from '@mui/material';
import { PatrimonioListItem } from '../interfaces/crea-patrim.interface';

interface Props {
    patrimonios: PatrimonioListItem[];
    loading: boolean;
}

const formatFecha = (fechreg: string): string => {
    if (!fechreg) return '-';
    // Expected input: "2026-04-14" (yyyy-MM-dd)
    const parts = fechreg.split('-');
    if (parts.length !== 3) return fechreg;
    const [yyyy, mm, dd] = parts;
    return `${dd}-${mm}-${yyyy}`;
};

export const PatrimonioTable = ({ patrimonios, loading }: Props) => {
    return (
        <div className="bg-white rounded-[10px] shadow-sm border border-[#E8E9EF]">

            {/* Header */}
            <div className="bg-[#14205B] rounded-t-[10px] px-8 py-4 flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#1164E7] rounded-full" />
                <h2 className="text-white font-semibold text-base tracking-wide">
                    Patrimonios Registrados
                </h2>
                {!loading && (
                    <span className="ml-auto text-white/70 text-sm">
                        {patrimonios.length} registro{patrimonios.length !== 1 ? 's' : ''}
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="overflow-x-auto">
                {loading ? (
                    <div className="flex justify-center items-center py-16">
                        <CircularProgress sx={{ color: '#1164E7' }} size={40} />
                    </div>
                ) : patrimonios.length === 0 ? (
                    <div className="text-center py-16 text-gray-400 text-sm">
                        No hay patrimonios registrados.
                    </div>
                ) : (
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-[#F3F3FA] border-b border-[#E8E9EF]">
                                <th className="text-left px-6 py-3 text-[#14205B] font-semibold whitespace-nowrap">
                                    RUC
                                </th>
                                <th className="text-left px-6 py-3 text-[#14205B] font-semibold">
                                    Nombre de Patrimonio
                                </th>
                                <th className="text-left px-6 py-3 text-[#14205B] font-semibold whitespace-nowrap">
                                    Fecha de Registro
                                </th>
                                <th className="text-left px-6 py-3 text-[#14205B] font-semibold whitespace-nowrap">
                                    Librería
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {patrimonios.map((item, index) => (
                                <tr
                                    key={`${item.codemp}-${index}`}
                                    className="border-b border-[#E8E9EF] hover:bg-[#F3F3FA] transition-colors"
                                >
                                    <td className="px-6 py-3 text-gray-700 whitespace-nowrap font-mono">
                                        {item.ruc}
                                    </td>
                                    <td className="px-6 py-3 text-gray-700">
                                        {item.nomemp}
                                    </td>
                                    <td className="px-6 py-3 text-gray-700 whitespace-nowrap">
                                        {formatFecha(item.fechreg)}
                                    </td>
                                    <td className="px-6 py-3 text-gray-700 whitespace-nowrap">
                                        {item.libreria}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};
