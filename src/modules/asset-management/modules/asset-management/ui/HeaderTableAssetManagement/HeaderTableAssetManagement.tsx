import { AssetStatusChangeIcon } from '@global/icons/AssetStatusChangeIcon';
import { ExcelOutlineIcon } from '@global/icons/ExcelOutlineIcon';
import { PdfOutlineIcon } from '@global/icons/PdfOutlineIcon';

interface AssetManagementTableProps {
	onOpenReportPdf?: () => void;
	onOpenReportExcel?: () => void;
	onExcuteCambioMasivo?: () => void;
	hasSelection?: boolean;
	disable?: boolean;
	onOpenReportExcelAll?: () => void;
}

export const HeaderTableAssetManagement = ({
	onOpenReportPdf,
	onOpenReportExcel,
	hasSelection = false,
	disable = true,
	onExcuteCambioMasivo,
	onOpenReportExcelAll,
}: AssetManagementTableProps) => {
	return (
		<div className='w-full px-4 py-4 flex flex-col md:flex-row items-end justify-between gap-4'>
			<h2>Activos registrados</h2>

			<div className="flex flex-col sm:flex-row gap-4 items-center">
				<button
					className="w-full md:w-[200px] h-12 btn-white-blue flex items-center gap-2"
					type="button"
					disabled={!hasSelection}
  					onClick={hasSelection ? () => onExcuteCambioMasivo?.() : undefined}
				>
					<AssetStatusChangeIcon />
					Cambio de Estado Masivo
				</button> 
				<button
					type="button"
					disabled={disable}
					onClick={onOpenReportPdf}
					className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
						${
						disable
							? "border-2 border-[#777EA0] text-[#777EA0] bg-[#F1F2F5] cursor-not-allowed"
            				: "border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white"
						}`}
				>
					<PdfOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
				</button>

				<button
					type="button"
					disabled={disable}
					onClick={onOpenReportExcel}
					className={`w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
						${
						disable
							? "border-2 border-[#777EA0] text-[#777EA0] bg-[#F1F2F5] cursor-not-allowed"
            				: "border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white"
						}`}
				>
					<ExcelOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
				</button>
				<button
					type="button"
					disabled={false}
					onClick={onOpenReportExcelAll}
					className={`w-full lg:w-[200px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200
						${
						false
							? "border-2 border-[#777EA0] text-[#777EA0] bg-[#F1F2F5] cursor-not-allowed"
            				: "border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white"
						}`}
				>
					<ExcelOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
					Reporte General
				</button>
  			</div>
		</div>
	);
};
