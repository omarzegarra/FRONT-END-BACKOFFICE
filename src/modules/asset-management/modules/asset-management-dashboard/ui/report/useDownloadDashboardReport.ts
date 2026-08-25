"use client";

import { useState } from "react";
import { useAssetDashboardParams } from "../../store/useAssetDashboardParams.store";
import { getDashboardDocuments, getDashboardStats, getDashboardSummary } from "../../services/dashboard.service";
import { DashboardReportTemplate } from "./DashboardReportTemplate";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardTablePage } from "./DashboardTablePage";
import { createRoot } from "react-dom/client";

const ROWS_PER_PAGE = 15;
const PAGE_WIDTH_PX  = 1122; // A4 landscape a 96dpi
const PAGE_HEIGHT_PX = 794;
 
function chunkItems<T>(arr: T[], size: number): T[][] {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
    return result;
}
 
async function renderToCanvas(
  element: React.ReactElement,
  width: number
): Promise<HTMLCanvasElement> {
  const html2canvas = (await import("html2canvas")).default;

  const container = document.createElement("div");
  container.style.cssText = `position:fixed;left:-9999px;top:0;width:${width}px;`;
  document.body.appendChild(container);

  // Montar con createRoot — el navegador aplica todos los estilos
  const root = createRoot(container);
  root.render(element);

  // Esperar a que el navegador pinte
  await new Promise<void>((r) => setTimeout(r, 300));

  const target = container.firstElementChild as HTMLElement;

  const canvas = await html2canvas(target, {
    scale: 2,
    useCORS: true,
    logging: false,
    windowWidth: width,
    width,
  });

  root.unmount();
  document.body.removeChild(container);
  return canvas;
}
 
export const useDownloadDashboardReport = () => {
    const [isDownloading, setIsDownloading] = useState(false);
    const bodyRequest = useAssetDashboardParams((s) => s.bodyRequest);
 
    const download = async () => {
        setIsDownloading(true);
        try {
            const baseRequest = {
                codempList:    bodyRequest.patrimonio?.length > 0 ? bodyRequest.patrimonio : null,
                tipoDocumento: bodyRequest.tipoDocumento || null,
                assetTypeId:   bodyRequest.tipoActivo ? Number(bodyRequest.tipoActivo) : null,
                estado:        bodyRequest.estado || null,
                buscarActivo:  bodyRequest.assetSearch || null,
            };
 
            const [summaryRes, statsRes, documentsRes] = await Promise.all([
                getDashboardSummary(  { ...baseRequest, pageSize: 10,    pageNumber: 1 }),
                getDashboardStats(    { ...baseRequest, pageSize: 10,    pageNumber: 1 }),
                getDashboardDocuments({ ...baseRequest, pageSize: 99999, pageNumber: 1 }),
            ]);
 
            const summary     = summaryRes.data;
            const stats       = statsRes.data;
            const items       = documentsRes.data.items ?? [];
            const generatedAt = new Date().toLocaleDateString("es-PE", {
                day: "2-digit", month: "2-digit", year: "numeric",
            });
 
            const { jsPDF } = await import("jspdf");
            const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
            const pageW = pdf.internal.pageSize.getWidth();   // 297mm
            const pageH = pdf.internal.pageSize.getHeight();  // 210mm
 
            // ── Página 1: header + KPIs + stats ───────────────────────────────
            const summaryElement = createElement(DashboardReportTemplate, { summary, stats, generatedAt });
            const summaryCanvas = await renderToCanvas(summaryElement, PAGE_WIDTH_PX);
            const summaryRatio  = pageW / (summaryCanvas.width / 2);
            pdf.addImage(summaryCanvas, "JPEG", 0, 0, pageW, summaryCanvas.height / 2 * summaryRatio, "", "FAST");
 
            // ── Páginas de tabla: un chunk por página ─────────────────────────
            const chunks = chunkItems(items, ROWS_PER_PAGE);
            for (let i = 0; i < chunks.length; i++) {
                pdf.addPage();
                const tableElement = createElement(DashboardTablePage, {
                    items:       chunks[i],
                    pageNumber:  i + 1,
                    totalPages:  chunks.length,
                    totalItems:  items.length,
                    generatedAt,
                });
                const tableCanvas = await renderToCanvas(tableElement, PAGE_WIDTH_PX);
                pdf.addImage(tableCanvas, "JPEG", 0, 0, pageW, pageH, "", "FAST");
            }
 
            const filename = `reporte-activos-${new Date().toISOString().slice(0, 10)}.pdf`;
            pdf.save(filename);
 
        } catch (err) {
            console.error("Error generando reporte PDF:", err);
        } finally {
            setIsDownloading(false);
        }
    };
 
    return { download, isDownloading };
};