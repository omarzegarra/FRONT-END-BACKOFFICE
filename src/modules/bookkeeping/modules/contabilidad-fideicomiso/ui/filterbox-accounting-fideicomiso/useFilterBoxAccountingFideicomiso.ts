import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { findEmp } from "../../services/accounting-fideicomiso.service";
import { useEffect, useState } from "react";
import { accountingFideicomisoSchema, AccountingFideicomisoSchema } from "../../schema/accounting-fideicomiso.schema";
import { FILTERS_ACCOUNTING_FIDEICOMISO_DEFAULT } from "../../const";
import { useAccountingFideicomisoParamsStore } from "../../store/useAccountingFideicomisoParams";
import { IAccountingFideicomisoEmpresaItem } from "../../interface/accounting-fideicomiso.interface";

export const useFilterBoxAccountingFideicomiso = () => {

	const { control, handleSubmit, setValue } =
		useForm<AccountingFideicomisoSchema>({
			resolver: yupResolver(accountingFideicomisoSchema),
			defaultValues: FILTERS_ACCOUNTING_FIDEICOMISO_DEFAULT
		});

	const setBodyRequest = useAccountingFideicomisoParamsStore(
		(state) => state.setBodyRequest
	);
	const setUrlParams = useAccountingFideicomisoParamsStore((state) => state.setUrlParams);

	const [empresasOriginales, setEmpresasOriginales] = useState<IAccountingFideicomisoEmpresaItem[]>([]);
	const [empresasFiltradas, setEmpresasFiltradas] = useState<IAccountingFideicomisoEmpresaItem[]>([]);
	const [busquedaEmpresa, setBusquedaEmpresa] = useState('Todos');
	const [mostrarDropdown, setMostrarDropdown] = useState(false);

	useEffect(() => {
		const fetchData = async () => {
			const response = await findEmp();
			const itemsFiltrados = response.filter(emp => emp.libreria.startsWith('PATRIM'));
			setEmpresasOriginales(itemsFiltrados);
		};
		fetchData();
	}, []);

	const formatLabel = (item: IAccountingFideicomisoEmpresaItem) =>
		`${item.codsubg.padStart(3, '0')} - ${item.nomemp}`;

	const handleBusquedaChange = (valor: string) => {
		setBusquedaEmpresa(valor);
		setMostrarDropdown(true);
		const filtradas = empresasOriginales.filter(emp =>
			formatLabel(emp).toLowerCase().includes(valor.toLowerCase())
		);
		setEmpresasFiltradas(filtradas);
	};

	const handleFocusEmpresa = () => {
		setBusquedaEmpresa('');
		setMostrarDropdown(true);
		setEmpresasFiltradas(empresasOriginales);
	};

	const handleSelectEmpresa = (item: IAccountingFideicomisoEmpresaItem) => {
		setValue('company', item.codemp);
		setBusquedaEmpresa(formatLabel(item));
		setMostrarDropdown(false);
	};

	const handleSelectTodos = () => {
		setValue('company', '0');
		setBusquedaEmpresa('Todos');
		setMostrarDropdown(false);
	};

	const handleBlurEmpresa = () => {
		setTimeout(() => setMostrarDropdown(false), 150);
	};

	const onSubmit = (data: AccountingFideicomisoSchema) => {
		setBodyRequest(data);
		setUrlParams({
			page: 1
		});
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		busquedaEmpresa,
		mostrarDropdown,
		empresasFiltradas,
		handleBusquedaChange,
		handleFocusEmpresa,
		handleSelectEmpresa,
		handleSelectTodos,
		handleBlurEmpresa,
	};

};
