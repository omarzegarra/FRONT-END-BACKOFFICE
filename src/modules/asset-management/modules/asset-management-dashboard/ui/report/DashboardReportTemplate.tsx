import { EstadoBadge } from "../../components/EstadoBadge";
import { IAssetDocument, IDashboardStats, IDashboardSummary } from "../../interfaces/dashboard.interface";
import { KpiCard } from "../KpiCard/KpiCard";
import { KpiCardPdf } from "../KpiCard/KpiCardPdf";
import { StatusDonutChart } from "../StatusDonutChart/StatusDonutChart";
import { TypeBreakdownCard } from "../TypeBreakdownCard/TypeBreakdownCard";
import { StatusDonutPdfChart } from "./StatusDonutPdfChart";
import { TypeBreakdownPdfCard } from "./TypeBreakdownPdfCard";

interface Props {
    summary:     IDashboardSummary;
    stats:       IDashboardStats;
    generatedAt: string;
}
 
export const DashboardReportTemplate = ({ summary, stats, generatedAt }: Props) => {
    const pctTas  = summary.totalActivos ? Math.round((summary.tasacionesVigentes      / summary.totalActivos) * 100) : 0;
    const pctCert = summary.totalActivos ? Math.round((summary.certificacionesVigentes / summary.totalActivos) * 100) : 0;
    const pctPol  = summary.totalActivos ? Math.round((summary.polizasVigentes         / summary.totalActivos) * 100) : 0;
 
    return (
        <div style={{
            width:           "1122px",
            padding:         "32px",
            backgroundColor: "#f8fafc",
            fontFamily:      "sans-serif",
            boxSizing:       "border-box",
        }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "24px" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: "#0f172a" }}>
                        Reporte de Gestión de Activos
                    </h1>
                    <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>
                        Grupo Coril · Intranet Patrimonial
                    </p>
                </div>
                <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>
                    Generado el {generatedAt}
                </p>
            </div>
 
            {/* KPI Cards — KpiCardPdf replica exacta del KpiCard con estilos inline */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
                <KpiCardPdf
                    label="TOTAL ACTIVOS"
                    value={summary.totalActivos}
                    sub={`${summary.documentosEsperados} documentos esperados`}
                    color="#12ac59"
                    progress={100}
                />
                <KpiCardPdf
                    label="TASACIONES VIGENTES"
                    value={summary.tasacionesVigentes}
                    sub={`${pctTas}% del total`}
                    color="#1164e7"
                    progress={pctTas}
                />
                <KpiCardPdf
                    label="CERTIFICACIONES VIGENTES"
                    value={summary.certificacionesVigentes}
                    sub={`${pctCert}% del total`}
                    color="#1164e7"
                    progress={pctCert}
                />
                <KpiCardPdf
                    label="PÓLIZAS VIGENTES"
                    value={summary.polizasVigentes}
                    sub={`${pctPol}% del total`}
                    color="#1164e7"
                    progress={pctPol}
                />
            </div>
 
            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "16px" }}>
                <StatusDonutPdfChart
                    title="ESTADO GLOBAL"
                    centerPercent={stats.global.pctVigente}
                    centerLabel="VIGENTES"
                    data={[
                        { label: "Vigente",          value: stats.global.vigente,   percent: stats.global.pctVigente,   color: "#12ac59" },
                        { label: "Próximo a vencer", value: stats.global.proximo,   percent: stats.global.pctProximo,   color: "#ffcd19" },
                        { label: "Vencido",          value: stats.global.vencido,   percent: stats.global.pctVencido,   color: "#ec0000" },
                        { label: "Pendiente",        value: stats.global.pendiente, percent: stats.global.pctPendiente, color: "#828181" },
                    ]}
                />
                <TypeBreakdownPdfCard
                    rows={[
                        { label: "Tasaciones",      total: stats.tasaciones.total,     vigente: stats.tasaciones.vigente,     proximo: stats.tasaciones.proximo,     vencido: stats.tasaciones.vencido,     pendiente: stats.tasaciones.pendiente },
                        { label: "Certificaciones", total: stats.certificaciones.total, vigente: stats.certificaciones.vigente,proximo: stats.certificaciones.proximo, vencido: stats.certificaciones.vencido, pendiente: stats.certificaciones.pendiente },
                        { label: "Pólizas",         total: stats.polizas.total,        vigente: stats.polizas.vigente,        proximo: stats.polizas.proximo,        vencido: stats.polizas.vencido,        pendiente: stats.polizas.pendiente },
                    ]}
                />
            </div>
        </div>
    );
};