import { AssetImportDetailDTO } from "../../interface/asset-management.interface";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export const downloadErrorExcel = async (
  errors: AssetImportDetailDTO[],
  batchId: number
) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Errores");

  worksheet.columns = [
    { header: "Fila", key: "rowNumber", width: 10 },
    { header: "Estado", key: "status", width: 15 },
    { header: "Mensaje de Error", key: "errorMessage", width: 80 },
    { header: "Fecha", key: "createdAt", width: 25 },
  ];

  worksheet.getRow(1).eachCell((cell) => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "1F497D" },
    };
    cell.alignment = { vertical: "middle", horizontal: "center" };
  });

  errors.forEach((err) => {
    worksheet.addRow({
      rowNumber: err.rowNumber,
      status: err.status,
      errorMessage: err.errorMessage || "",
      createdAt: new Date(err.createdAt).toLocaleString(),
    });
  });

  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(
    new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
    `errores_batch_${batchId}.xlsx`
  );
};