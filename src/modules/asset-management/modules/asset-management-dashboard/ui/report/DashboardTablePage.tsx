"use client";

import { EstadoBadge } from "../../components/EstadoBadge";
import { IAssetDocument } from "../../interfaces/dashboard.interface";
import { EstadoBadgePdf } from "./EstadoBadgePdf";

interface Props {
    items:       IAssetDocument[];
    pageNumber:  number;
    totalPages:  number;
    totalItems:  number;
    generatedAt: string;
}
 
const COLUMNS = [
    { key: "activoNombre",     label: "Activo",        width: "14%" },
    { key: "patrimoniNombre",  label: "Patrimonio",    width: "22%" },
    { key: "tipoDocumento",    label: "Tipo doc.",     width: "10%" },
    { key: "idDocumento",      label: "ID Documento",  width: "20%" },
    { key: "fechaEmision",     label: "Emisión",       width: "10%" },
    { key: "fechaVencimiento", label: "Vencimiento",   width: "10%" },
    { key: "estadoDocumento",  label: "Estado",        width: "10%" },
];
 
export const DashboardTablePage = ({ items, pageNumber, totalPages, totalItems, generatedAt }: Props) => ( 
    <div style={{
        width: "1122px",
        minHeight: "794px",
        padding: "24px 28px",
        backgroundColor: "#f8fafc",
        fontFamily: "sans-serif",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
    }}>
        
        {/* Mini header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#1e40af", letterSpacing: "0.05em" }}>
                LISTADO DE DOCUMENTOS
            </span>
            <span style={{ fontSize: "10px", color: "#94a3b8" }}>
                Pág. {pageNumber} / {totalPages} · {generatedAt}
            </span>
        </div>
 
        {/* Tabla */}
        <div style={{ backgroundColor: "#fff", borderRadius: "8px", border: "1px solid #e2e8f0", flex: 1 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
                <thead>
                    <tr style={{ backgroundColor: "#eff6ff" }}>
                        {COLUMNS.map((col) => (
                            <th key={col.key} style={{
                                padding: "7px 7px",
                                textAlign: "center",
                                color: "#1164e7",
                                fontWeight: 500,
                                borderBottom: "1px solid #e2e8f0",
                                whiteSpace: "nowrap",
                                width: col.width,
                            }}>
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {items.map((row, i) => (
                        <tr key={row.assetRegId ?? i} style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
                            <td style={{ padding: "8px 5px", color: "#0f172a", textAlign: "left",   wordBreak: "break-word" }}>{row.activoNombre     ?? "-"}</td>
                            <td style={{ padding: "8px 5px", color: "#64748b", textAlign: "center", wordBreak: "break-word" }}>{row.patrimoniNombre  ?? "-"}</td>
                            <td style={{ padding: "8px 5px", color: "#64748b", textAlign: "center" }}>{row.tipoDocumento    ?? "-"}</td>
                            <td style={{ padding: "8px 5px", color: "#64748b", textAlign: "center", wordBreak: "break-all"  }}>{row.idDocumento      ?? "-"}</td>
                            <td style={{ padding: "8px 5px", color: "#64748b", textAlign: "center" }}>{row.fechaEmision     ?? "-"}</td>
                            <td style={{ padding: "8px 5px", color: "#64748b", textAlign: "center" }}>{row.fechaVencimiento ?? "-"}</td>
                            <td style={{ padding: "4px 5px", textAlign: "center", verticalAlign: "middle" }}>
                                <EstadoBadgePdf estado={row.estadoDocumento} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
 
            {/* Footer solo en última página */}
            {pageNumber === totalPages && (
                <div style={{ padding: "8px 14px", color: "#94a3b8", fontSize: "10px", borderTop: "1px solid #e2e8f0" }}>
                    Total de registros: {totalItems}
                </div>
            )}
        </div>
    </div>
);