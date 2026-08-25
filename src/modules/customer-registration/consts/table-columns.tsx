import { FilterSearchIcon } from '@global/icons';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { ICustomerDataConsultCard } from '../modules/consult-card/interface/customer-data.interface';
interface IFilterColumn {
  data: ICustomerDataConsultCard[];
  toggleSelectAllRows: (custodies: ICustomerDataConsultCard[]) => void;
  checkedValue: boolean;
}
export const TABLE_COLUMNS_CUSTOMER = [
	// {
	// 	key: 'filter',
	// 	width: '50px',
	// 	content: (openModal: VoidFunction, module: string) =>
	// 		module === 'card-management' ? (
	// 			<button
	// 				onClick={openModal}
	// 				title='Filtrar'>
	// 				<FilterSearchIcon />
	// 			</button>
	// 		) : null,
	// },
	{
		key: "filter",
		width: "50px",
		content: ({
		  toggleSelectAllRows,
		  checkedValue,
		  data,
		}: IFilterColumn) => (
		  <div className="flex items-center gap-x-[10px] justify-center">
			<CustomCheckbox
			  onChange={() => toggleSelectAllRows(data)}
			  checked={checkedValue}
			/>
		  </div>
		),
		condition: (module: string) => module === 'card-management'
	  },
	{ key: 'accountCode', label: 'Cód. Cuenta', width: '100px' },
	{ key: 'linkExtranet', label: 'Acceso Extranet', width: '120px', condition: (module: string) => module === 'card-management' },
	{ key: 'status', label: 'Estado', width: '190px' },
	// { key: 'pendingFirms', label: 'Detalle del estado', width: '220px', condition: (module: string) => module === 'card-management' },
	{ key: 'clientDoc', label: 'Doc. Cliente', width: '190px' },
	{ key: 'name', label: 'Cliente', width: '190px' },
	{ key: 'agent', label: 'Funcionario', width: '190px', condition: (module: string, company?: string) => company !== '22' },
	{ key: 'clientType', label: 'Tipo Cliente', width: '190px' },
	{ key: 'viewPdf', label: 'Fichas PDF', width: '190px' },
	// { key: 'approvedPdf', label: 'PDF Aprob.', width: '190px' },
	{
		key: 'requirements',
		label: 'Requisitos',
		width: '190px',
		condition: (module: string) => module !== 'operations-management',
	},
	{
		key: 'reportRequirements',
		label: 'Reportes',
		width: '190px',
		condition: (module: string) => module === 'complince-management',
	},
	{
		key: 'cavali',
		label: 'Cód. CAVALI',
		width: '190px',
		condition: (module: string) => module === 'operations-management',
	},
	{
		key: 'observations',
		label: 'Observación',
		width: '160px',
		condition: (module: string) => module !== 'operations-management',
	},
	{
		key: 'digitalSignature',
		label: 'Firma digital \n(Clientes)',
		width: '190px',
		condition: (module: string) => module === 'card-management',
	},
	{
		key: 'digitalSignatureOfficer',
		label: 'Firma digital \n(Representantes)',
		width: '190px',
		condition: (module: string) => module === 'card-management',
	},
];

export const TABLE_COLUMS_CUSTOMER_LOGS = [
	{ key: 'user', label: 'Usuario' },
	{ key: 'date', label: 'Fecha de registro' },
	{ key: 'motive', label: 'Motivo' },
];
