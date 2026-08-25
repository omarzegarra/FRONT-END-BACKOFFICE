import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useQueryClient } from "@tanstack/react-query";
import { usePlanContableMaestroParams } from "../../store/usePlanContableMaestroParams";
import { useCuentasMaestrasQuery } from "../../store/useCuentasMaestrasQuery";
import { useModal } from "@global/hooks/useModal";
import { useEffect, useMemo, useState } from "react";
import { ICuentaMaestraItem } from "../../interface/plan-contable-maestro.interface";
import { aprobarCuentaMaestra, aprobarCuentaMaestraMasivo, bloquearCuentaMaestra, deleteCuentaMaestra, deleteCuentaMaestraMasivo, desbloquearCuentaMaestra, enviarAprobacionCuentaMaestra, enviarAprobacionCuentaMaestraMasivo, getCuentaMaestraById, marcarObsoletaCuentaMaestra, rechazarCuentaMaestraMasivo } from "../../service/plan-contable-maestro.service";
import { useSelectedCuentasStore } from "../../store/useSelectedCuentasStore";
import { useRowSelectStore } from "../../store/useRowSelectStore";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const usePlanContableMaestroTable = () => {

	const { handleSelectRow, selectRow, resetSelectRow, toggleSelectAllRows } = useRowSelect<ICuentaMaestraItem>();

	const [ editTarget, setEditTarget ] = useState<ICuentaMaestraItem | null>(null);

	const [ detailTarget, setDetailTarget ] = useState<ICuentaMaestraItem | null>(null);

	const setUrlParams = usePlanContableMaestroParams((s) => s.setUrlParams);
	const urlParams    = usePlanContableMaestroParams((s) => s.urlParams);
	const bodyRequest  = usePlanContableMaestroParams((s) => s.bodyRequest);

	const modalMethods = useModal();

	const SORT_FIELD_MAP: Record<string, keyof ICuentaMaestraItem> = {
		codigoCuenta: 'cuenta',
		nombre: 'nombreCuenta',
		tipo: 'tipoPcge',
		moneda: 'moneda',
		corriente: 'corriente',
		movimiento: 'seUtiliza',
		eeff: 'eeff',
		cod: 'cod',
		signoEeff: 'signoEeff',
		estado: 'estado',
		fechaCreacion: 'fechaCreacion',
	};

	const [sortKey, setSortKey] = useState<string | null>(null);
	const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

	const handleSort = (key: string) => {
		if (sortKey === key) {
			setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
		} else {
			setSortKey(key);
			setSortDir('asc');
		}
	};

    const { page, size } = usePlanContableMaestroParams((s) => s.urlParams);

	const setLoader = useLoaderStore((state) => state.setLoader);

	const queryClient = useQueryClient();
	const refreshTable = () => {
		queryClient.invalidateQueries({
			queryKey: ["get-cuentas-maestras"]
		});
	};

	const registerReset = useRowSelectStore((s) => s.registerReset);

	const { data, isFetching } = useCuentasMaestrasQuery({
		page,
		size,
		...bodyRequest,
	});

	const rawItems = data?.data.items ?? [];

	const items = useMemo(() => {
		if (!sortKey || !SORT_FIELD_MAP[sortKey]) return rawItems;
		const field = SORT_FIELD_MAP[sortKey];
		return [...rawItems].sort((a, b) => {
			const aVal = a[field];
			const bVal = b[field];
			if (typeof aVal === 'number' && typeof bVal === 'number') {
				return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
			}
			return sortDir === 'asc'
				? String(aVal ?? '').localeCompare(String(bVal ?? ''))
				: String(bVal ?? '').localeCompare(String(aVal ?? ''));
		});
	}, [rawItems, sortKey, sortDir]);
	const pagination = data?.data.pagination;

	const handleOpenEdit = async (id: number) => {
		const response = await getCuentaMaestraById(id);
		setEditTarget(response.data);
	}

	const handleOpenDetail = async (id: number) => {
		const response = await getCuentaMaestraById(id);
		setDetailTarget(response.data);
	}

	const handleEnviarAprobacion = async (id: number) => {
		setLoader(true);
		await enviarAprobacionCuentaMaestra(id);
		toast.success("Cuenta enviada a aprobación");
		refreshTable();
		setLoader(false);
	};

	const handleAprobar = async (id: number) => {
		setLoader(true);
		await aprobarCuentaMaestra(id);
		toast.success("Cuenta aprobada");
		refreshTable();
		setLoader(false);
	};

	const handleBloquear = async (id: number) => {
		setLoader(true);
		await bloquearCuentaMaestra(id);
		toast.success("Cuenta bloqueada");
		refreshTable();
		setLoader(false);
	};

	const handleDesbloquear = async (id: number) => {
		setLoader(true);
		await desbloquearCuentaMaestra(id);
		toast.success("Cuenta desbloqueada");
		refreshTable();
		setLoader(false);
	};

	const handleMarcarObsoleto = async (id: number) => {
		setLoader(true);
		await marcarObsoletaCuentaMaestra(id);
		toast.success("Cuenta marcada como obsoleta");
		refreshTable();
		setLoader(false);
	}

	const handleEnviarAprobacionMasivo = async () => {
		const rows = selectRow.filter((row) => row.estado === "B");

		if (rows.length === 0) {
			toast.warning("Seleccione cuentas en BORRADOR");
			return;
		}

		const response = await enviarAprobacionCuentaMaestraMasivo({
			ids: rows.map((row) => row.id)
		});
		toast.success(response.data?.mensaje?? `${rows.length} cuenta(s) enviada(s) a aprobacion`);
		resetSelectRow();
		refreshTable();
	};

	const handleAprobarMasivo = async () => {
		const rows = selectRow.filter((row) => row.estado === "P");
		if (rows.length === 0) {
			toast.warning("Seleccione cuentas PENDIENTES");
			return;
		}
		const response = await aprobarCuentaMaestraMasivo({
			ids: rows.map((row) => row.id)
		});
		toast.success(response.data?.mensaje ?? `${rows.length} cuenta(s) aprobada(s)`);
		resetSelectRow();
		refreshTable();
	};

	const handleRechazarMasivo = async (motivo: string) => {
		const rows = selectRow.filter((row) => row.estado === "P");

		if (rows.length === 0) {
			toast.warning("Seleccione cuentas PENDIENTES");
			return;
		}
		const response = await rechazarCuentaMaestraMasivo({
			ids: rows.map((row) => row.id),
			motivo
		});
		toast.success(response.data?.mensaje ?? `${rows.length} cuenta(s) rechazada(s)`);
		resetSelectRow();
		refreshTable();
	};

	const handleEliminar = async (id: number) => {
		setLoader(true);
		await deleteCuentaMaestra(id);
		toast.success("Cuenta eliminada correctamente");
		refreshTable();
		setLoader(false);
	};

	const handleEliminarMasivo = async () => {
		if (selectRow.length === 0) return;
		setLoader(true);
		await deleteCuentaMaestraMasivo(selectRow.map((row) => row.id));
		toast.success(`${selectRow.length} cuenta(s) eliminada(s) correctamente`);
		resetSelectRow();
		refreshTable();
		setLoader(false);
	};

	const setCuentasSeleccionadas = useSelectedCuentasStore(
		(s) => s.setCuentasSeleccionadas
	);

	useEffect(() => {
		setCuentasSeleccionadas(
			selectRow.map((row) => ({
				id: row.id,
				cuenta: row.cuenta,
				nombreCuenta: row.nombreCuenta,
				estado: row.estado,
			}))
		);
	}, [selectRow]);

	useEffect(() => {
		registerReset(resetSelectRow);
	}, []);

  return {
	selectRow,
	handleSelectRow,
	resetSelectRow,
	refreshTable,
    dataTable: items,
    isFetchingDataTable: isFetching,
    totalElements: pagination?.totalItems ?? 0,
    totalPages: pagination?.totalPages ?? 0,
	...urlParams,
	setUrlParams,
	modalMethods,
	handleOpenEdit,
	editTarget, 
	setEditTarget,
	handleOpenDetail,
	detailTarget, 
	setDetailTarget,
	handleEnviarAprobacion,
	handleAprobar,
	handleBloquear,
	handleDesbloquear,
	handleMarcarObsoleto,
	toggleSelectAllRows,

	handleEnviarAprobacionMasivo,
	handleAprobarMasivo,
	handleRechazarMasivo,

	setLoader,

	handleEliminar,
	handleEliminarMasivo,

	sortKey,
	sortDir,
	handleSort,
  };
};