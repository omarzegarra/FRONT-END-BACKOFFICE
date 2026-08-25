import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { Option } from "../../interface/accounting-fideicomiso.interface";
import { FILTERS_ACCOUNTING_FIDEICOMISO_TIPO_DEFAULT } from "../../const";
import { accountingFideicomisoTipoSchema, AccountingFideicomisoTipoSchema } from "../../schema/accounting-fideicomiso-tipo.schema";
import { generateReportExcel, generateReportPdf } from "../../services/accounting-fideicomiso.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";

export interface ErData {
	triIni: string;
	triFin: string;
	triIniC: string;
	triFinC: string;
	iniAcu: string;
	finAcu: string;
	iniAcuC: string;
	finAcuC: string;
	mensual: boolean;
}

export const useModalReportAccountingFideicomiso = () => {

	const { control } = useForm<AccountingFideicomisoTipoSchema>({
		resolver: yupResolver(accountingFideicomisoTipoSchema),
		defaultValues: FILTERS_ACCOUNTING_FIDEICOMISO_TIPO_DEFAULT
	});

	const setLoader = useLoaderStore((state) => state.setLoader);

	const [companiesList] = useState<Option[]>([
		{ value: "0", label: "Todos" },
		{ value: "1", label: "ESF - Estado de situación financiera" },
		{ value: "2", label: "ER - Estado de resultados" },
		{ value: "3", label: "CAL - Cálculo tributario" },
		{ value: "4", label: "IG - Ingresos y gastos" },
	]);

	const [fecha, setFecha] = useState<string | null>(null);
	const [fechaComparacion, setFechaComparacion] = useState<string | null>(null);
	const [erData, setErData] = useState<ErData | null>(null);

	const buildPayload = (libreria: string, tipo: string) => {
		const idlib = parseInt(libreria.replace('PATRIM', '').trim(), 10);
		if (tipo === "1") {
			if (!fecha || !fechaComparacion) return null;
			return { idlib, tipo, esfData: { fecha, fechaComparacion, items: [] } };
		}
		if (tipo === "2") {
			if (!erData) return null;
			return { idlib, tipo, erData: { ...erData, items: [] } };
		}
		return null;
	};

	const handleGenerarPdf = async (libreria: string, tipo: string) => {
		const payload = buildPayload(libreria, tipo);
		if (!payload) return;
		setLoader(true);
		try {
			const response = await generateReportPdf(payload);
			downloadFile(response, `Reporte_${tipo}_${libreria}.pdf`);
		} catch {
			toast.error("Error al generar el PDF");
		} finally {
			setLoader(false);
		}
	};

	const handleGenerarExcel = async (libreria: string, tipo: string) => {
		const payload = buildPayload(libreria, tipo);
		if (!payload) return;
		setLoader(true);
		try {
			const response = await generateReportExcel(payload);
			downloadFile(response, `Reporte_${tipo}_${libreria}.xlsx`);
		} catch {
			toast.error("Error al generar el Excel");
		} finally {
			setLoader(false);
		}
	};

	return {
		control,
		companiesList,
		fecha,
		setFecha,
		fechaComparacion,
		setFechaComparacion,
		erData,
		setErData,
		handleGenerarPdf,
		handleGenerarExcel,
	};

};
