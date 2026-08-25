import html2pdf from "html2pdf.js";

interface PdfConfig {
  elementId: string;
  filename: string;
  orientation?: 'portrait' | 'landscape';
}

export const downloadPreviewPdf = async ({
  elementId,
  filename,
  orientation = 'portrait',
}: {
  elementId: string;
  filename: string;
  orientation?: 'portrait' | 'landscape';
}) => {
  // IMPORT SOLO EN CLIENTE
  const html2pdf = (await import('html2pdf.js')).default;

  const element = document.getElementById(elementId);
  if (!element) return;

  html2pdf()
    .set({
      margin: [10, 10, 10, 10],
      filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation,
      },
      pagebreak: { 
        mode: 'css',
        before: '.page-break-before',
        after: '.page-break-after',
        avoid: '.page-break-avoid'
      },
    } as any)
    .from(element)
    .save();
};