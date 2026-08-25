import { useMemo, useState, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useAuthStore } from '@global/store/auth/useAuthStore';
import {
	DescargarDocumentosSireRequest,
	EmpresaDocumentoSire,
	ExportReportSirePurchase,
	FacturaSire,
	TipoDocumentoSire,
} from 'modules/accounting/interfaces/request/purcharse.request.interface';
import {
	descargarDocumentosSire,
	generarDetraccionesPurchase,
	listarFacturasSire,
} from 'modules/accounting/services/purchase.service';
import { CompareTypeEnum } from 'modules/accounting/const/enums';
import { useGenerateCompareSIRE } from 'modules/accounting/hooks/useGenerateCompareSIRE';

const INITIAL_FILTERS = {
	filtroSerie: '',
	filtroNroComprobante: '',
	filtroRucProveedor: '',
	soloNoEnAs400: false,
};

const PAGE_SIZE = 20;

export const useFacturasSire = () => {
	const [open, setOpen] = useState(false);
	const [facturas, setFacturas] = useState<FacturaSire[]>([]);
	const [selectedFacturas, setSelectedFacturas] = useState<FacturaSire[]>([]);
	const [requestParams, setRequestParams] = useState<ExportReportSirePurchase | null>(null);
	const [filters, setFilters] = useState(INITIAL_FILTERS);

	const [currentPage, setCurrentPage] = useState(0);

	const setLoader = useLoaderStore((state) => state.setLoader);
	const codusu = useAuthStore((state) => state.user);
	const facturaKey = (f: FacturaSire) =>
		`${f.serie}-${f.nroComprobante}-${f.rucProveedor}`;
	const { mutateAsync: fetchFacturas, isPending: isPendingFetch } = useMutation({
		mutationFn: (body: ExportReportSirePurchase) => {
			setLoader(true);
			return listarFacturasSire(body);
		},
		onSuccess: (data) => {
			setFacturas(data);
			setSelectedFacturas([]);
			setCurrentPage(0);
			setOpen(true);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const setFilter = <K extends keyof typeof INITIAL_FILTERS>(
		key: K,
		value: (typeof INITIAL_FILTERS)[K],
	) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
		setCurrentPage(0);
	};

	const clearFilters = () => {
		setFilters(INITIAL_FILTERS);
		setCurrentPage(0);
	};
	const useDebounce = <T,>(value: T, delay: number): T => {
		const [debounced, setDebounced] = useState(value);

		useEffect(() => {
			const t = setTimeout(() => setDebounced(value), delay);
			return () => clearTimeout(t);
		}, [value, delay]);

		return debounced;
	};
	const debouncedFilters = useDebounce(filters, 300);
	const filteredFacturas = useMemo(() => {
		const serie = debouncedFilters.filtroSerie.trim().toLowerCase();
		const nro = debouncedFilters.filtroNroComprobante.trim().toLowerCase();
		const ruc = debouncedFilters.filtroRucProveedor.trim().toLowerCase();

		return facturas.filter((f) => {
			const serieVal = String(f.serie ?? '').toLowerCase();
			const nroVal = String(f.nroComprobante ?? '').toLowerCase();
			const rucVal = String(f.rucProveedor ?? '').toLowerCase();

			if (serie && !serieVal.includes(serie)) return false;
			if (nro && !nroVal.includes(nro)) return false;
			if (ruc && !rucVal.includes(ruc)) return false;
			if (debouncedFilters.soloNoEnAs400 && f.enAs400 === true) return false;

			return true;
		});
	}, [facturas, debouncedFilters]);

	const totalPages = Math.max(1, Math.ceil(filteredFacturas.length / PAGE_SIZE));
	const safePage = Math.min(currentPage, totalPages - 1);

	const pagedFacturas = useMemo(() => {
		const start = safePage * PAGE_SIZE;
		return filteredFacturas.slice(start, start + PAGE_SIZE);
	}, [filteredFacturas, safePage]);

	const goToPage = (page: number) => {
		const clamped = Math.max(0, Math.min(page, totalPages - 1));
		setCurrentPage(clamped);
	};

	

	useEffect(() => {
		setCurrentPage(0);
	}, [debouncedFilters]);

	const buildDescargaBody = (
		tipoDocumento: TipoDocumentoSire,
	): DescargarDocumentosSireRequest => {
		const empresasMap = new Map<string, EmpresaDocumentoSire>();

		selectedFacturas.forEach((factura) => {
			const rucEmpresa = factura.ruc;
			if (!empresasMap.has(rucEmpresa)) {
				empresasMap.set(rucEmpresa, {
					rucEmpresa,
					codemp: factura.codemp,
					cantidadFacturas: 0,
					facturas: [],
				});
			}
			const empresa = empresasMap.get(rucEmpresa)!;
			empresa.facturas.push({
				serie: factura.serie,
				numero: factura.nroComprobante,
				rucProveedor: factura.rucProveedor,
				tipoComprobante: factura.tipoComprobante,
			});
			empresa.cantidadFacturas = empresa.facturas.length;
		});

		return {
			tipoDocumento,
			periodo: `${requestParams?.anio}${requestParams?.mes}`,
			codusu: codusu || '',
			empresas: Array.from(empresasMap.values()),
		};
	};
	const selectedKeys = useMemo(() => {
		return new Set(selectedFacturas.map(facturaKey));
	}, [selectedFacturas]);

	const { mutateAsync: onDescargarXml, isPending: isPendingXml } = useMutation({
		mutationFn: () => {
			setLoader(true);
			return descargarDocumentosSire(buildDescargaBody(TipoDocumentoSire.XML));
		},
		onSuccess: async (res) => {
			if (res.status === 202) {
				const text = await res.data.text();
				const json = JSON.parse(text);
				toast.info(json.message || "El archivo se está generando y será enviado al correo");
			} else {
				downloadFile(res.data, "facturas_xml.zip");
				toast.success("XML descargado correctamente");
			}
		},
		onError: (error) => toast.error(error.message),
		onSettled: () => setLoader(false),
	});

	const { mutateAsync: onDescargarCdr, isPending: isPendingCdr } = useMutation({
		mutationFn: () => {
			setLoader(true);
			return descargarDocumentosSire(buildDescargaBody(TipoDocumentoSire.CDR));
		},
		onSuccess: async (res) => {
			if (res.status === 202) {
				const text = await res.data.text();
				const json = JSON.parse(text);
				toast.info(json.message || "El archivo se está generando y será enviado al correo");
			} else {
				downloadFile(res.data, "facturas_cdr.zip");
				toast.success("CDR descargado correctamente");
			}
		},
		onError: (error) => toast.error(error.message),
		onSettled: () => setLoader(false),
	});

	const { mutateAsync: onDescargarPdf, isPending: isPendingPdf } = useMutation({
		mutationFn: () => {
			setLoader(true);
			return descargarDocumentosSire(buildDescargaBody(TipoDocumentoSire.PDF));
		},
		onSuccess: async (res) => {
			if (res.status === 202) {
				const text = await res.data.text();
				const json = JSON.parse(text);
				toast.info(json.message || "El archivo se está generando y será enviado al correo");
			} else {
				downloadFile(res.data, "facturas_pdf.zip");
				toast.success("PDF descargado correctamente");
			}
		},
		onError: (error) => toast.error(error.message),
		onSettled: () => setLoader(false),
	});

	const [isDetraccionBlocked, setIsDetraccionBlocked] = useState(false);
	const detraccionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const { mutateAsync: _descargarDetraccion, isPending: isPendingDetraccion } = useMutation({
		mutationFn: () => {
			if (!requestParams) {
				throw new Error('No hay parametros para generar detracciones');
			}

			setLoader(true);
			return generarDetraccionesPurchase({ ...requestParams, codusu });
		},
		onSuccess: (data) => {
			if (data.status === 'SUCCESS') {
				toast.success(data.message);
			} else {
				toast.error(data.message);
			}
		},
		onError: (error) => toast.error(error.message),
		onSettled: () => setLoader(false),
	});

	const onDescargarDetraccion = async () => {
		if (isDetraccionBlocked) return;
		setIsDetraccionBlocked(true);
		if (detraccionTimerRef.current) clearTimeout(detraccionTimerRef.current);
		detraccionTimerRef.current = setTimeout(() => setIsDetraccionBlocked(false), 10_000);
		await _descargarDetraccion();
	};

	const { mutateAsync: onGenerateComparePurchaseSIRE, isPending: isPendingReporte } = useGenerateCompareSIRE(
		() => setOpen(false),
	);

	const onGenerarReporte = async () => {
		if (!requestParams) return;
		await onGenerateComparePurchaseSIRE({
			tipo: CompareTypeEnum.PURCHASE,
			codemp: requestParams.codemp,
			anio: requestParams.anio,
			mes: requestParams.mes,
		});
	};

	const openModal = async (params: ExportReportSirePurchase) => {
		setRequestParams(params);
		setFilters(INITIAL_FILTERS);
		setCurrentPage(0);
		await fetchFacturas(params);
	};

	const closeModal = () => {
		setOpen(false);
		setFacturas([]);
		setSelectedFacturas([]);
		setRequestParams(null);
		setFilters(INITIAL_FILTERS);
		setCurrentPage(0);
	};



	const toggleSelectAll = () => {
		const filteredKeys = new Set(filteredFacturas.map(facturaKey));

		const allFilteredSelected =
			filteredFacturas.length > 0 &&
			filteredFacturas.every((f) => selectedKeys.has(facturaKey(f)));

		if (allFilteredSelected) {
			setSelectedFacturas((prev) =>
				prev.filter((s) => !filteredKeys.has(facturaKey(s)))
			);
		} else {
			setSelectedFacturas((prev) => {
				const newMap = new Map(prev.map(f => [facturaKey(f), f]));

				filteredFacturas.forEach(f => {
					newMap.set(facturaKey(f), f);
				});

				return Array.from(newMap.values());
			});
		}
	};

	const toggleSelectPage = () => {
		const pageKeys = new Set(pagedFacturas.map(facturaKey));
		const allPageSelected =
			pagedFacturas.length > 0 &&
			pagedFacturas.every((f) => selectedKeys.has(facturaKey(f)));

		if (allPageSelected) {
			setSelectedFacturas((prev) =>
				prev.filter((s) => !pageKeys.has(facturaKey(s)))
			);
		} else {
			setSelectedFacturas((prev) => {
				const newMap = new Map(prev.map(f => [facturaKey(f), f]));
				pagedFacturas.forEach(f => {
					newMap.set(facturaKey(f), f);
				});
				return Array.from(newMap.values());
			});
		}
	};

	const toggleFactura = (factura: FacturaSire) => {
		const key = facturaKey(factura);
		const isSelected = selectedFacturas.some((f) => facturaKey(f) === key);
		if (isSelected) {
			setSelectedFacturas((prev) => prev.filter((f) => facturaKey(f) !== key));
		} else {
			setSelectedFacturas((prev) => [...prev, factura]);
		}
	};

	const isFacturaSelected = (factura: FacturaSire) =>
		selectedKeys.has(facturaKey(factura));

	const isPendingAction =
		isPendingXml ||
		isPendingCdr ||
		isPendingPdf ||
		isPendingDetraccion ||
		isPendingReporte;
	const hasSelection = selectedFacturas.length > 0;
	const allSelected =
		filteredFacturas.length > 0 &&
		filteredFacturas.every((f) => selectedKeys.has(facturaKey(f)));
	const pageSelected =
		pagedFacturas.length > 0 &&
		pagedFacturas.every((f) => selectedKeys.has(facturaKey(f)));

	return {
		open,
		facturas: pagedFacturas,
		totalFiltered: filteredFacturas.length,
		totalFacturas: facturas.length,
		currentPage: safePage,
		totalPages,
		pageSize: PAGE_SIZE,
		goToPage,
		selectedFacturas,
		isPendingFetch,
		isPendingAction,
		hasSelection,
		allSelected,
		filters,
		setFilter,
		clearFilters,
		openModal,
		closeModal,
		toggleSelectAll,
		toggleSelectPage,
		pageSelected,
		toggleFactura,
		isFacturaSelected,
		onDescargarXml,
		onDescargarCdr,
		onDescargarPdf,
		onDescargarDetraccion,
		isDetraccionBlocked,
		onGenerarReporte,
	};
};
